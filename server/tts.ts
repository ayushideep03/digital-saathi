/**
 * Natural-voice text-to-speech (server-side; API keys never reach the browser).
 *
 * Order: ElevenLabs (if configured and has credits) → Gemini TTS (if a Gemini
 * key is set). If neither works the client uses the browser's built-in voice.
 */
type Lang = 'en' | 'hi' | 'hinglish' | 'ur' | 'gbm';

export class TtsError extends Error {
  constructor(public code: 'quota' | 'auth' | 'failed' | 'not_configured', message: string) { super(message); }
}

export function ttsConfigured(): boolean {
  return !!(process.env.ELEVENLABS_API_KEY || process.env.GEMINI_API_KEY);
}

/* ---------------- ElevenLabs ---------------- */

/** Multilingual voice (English, Hindi, Urdu). Override with ELEVENLABS_VOICE_ID. */
const ELEVEN_DEFAULT_VOICE = 'EXAVITQu4vr4xnSDxMaL';
/** When the quota is used up, skip ElevenLabs for a while instead of failing every request. */
let elevenPausedUntil = 0;

/**
 * Flash v2.5 is fast and uses half the credits; it covers English and Hindi
 * (Hinglish and Garhwali are read with Hindi pronunciation). Urdu uses v3.
 */
function elevenModel(lang: Lang): string {
  if (lang === 'ur') return process.env.ELEVENLABS_MODEL_URDU || 'eleven_v3';
  return process.env.ELEVENLABS_MODEL_ID || 'eleven_flash_v2_5';
}

/** ElevenLabs voice ids are 20 letters/digits. */
export function isVoiceId(v: unknown): v is string {
  return typeof v === 'string' && /^[A-Za-z0-9]{16,32}$/.test(v);
}

export function defaultVoiceId(): string {
  return process.env.ELEVENLABS_VOICE_ID || ELEVEN_DEFAULT_VOICE;
}

/** True while ElevenLabs is skipped because its monthly quota is used up. */
export function elevenPaused(): boolean { return Date.now() < elevenPausedUntil; }

async function elevenLabs(text: string, lang: Lang, slow: boolean, voiceId?: string): Promise<{ audio: ArrayBuffer; type: string }> {
  const voice = voiceId || defaultVoiceId();
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY!, 'content-type': 'application/json', accept: 'audio/mpeg' },
    body: JSON.stringify({
      text,
      model_id: elevenModel(lang),
      voice_settings: { stability: 0.6, similarity_boost: 0.75, speed: slow ? 0.85 : 1.0 },
    }),
    signal: AbortSignal.timeout(25_000),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    if (body.includes('quota_exceeded')) {
      elevenPausedUntil = Date.now() + 30 * 60_000;
      throw new TtsError('quota', 'ElevenLabs quota used up');
    }
    if (res.status === 401 || res.status === 403) throw new TtsError('auth', 'ElevenLabs key rejected');
    throw new TtsError('failed', `ElevenLabs HTTP ${res.status}`);
  }
  return { audio: await res.arrayBuffer(), type: 'audio/mpeg' };
}

/* ---------------- Gemini TTS ---------------- */

/**
 * Each Gemini voice model has its own (small, on the free tier) per-minute
 * allowance, so on a rate limit the next model is tried.
 */
const GEMINI_TTS_MODELS = () => (process.env.GEMINI_TTS_MODEL
  ? [process.env.GEMINI_TTS_MODEL]
  : ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts']);
const GEMINI_VOICE = () => process.env.GEMINI_TTS_VOICE || 'Kore';

/** Gemini returns raw 16-bit PCM; wrap it in a WAV header so browsers can play it. */
function pcmToWav(pcm: Uint8Array, sampleRate: number): ArrayBuffer {
  const buf = new ArrayBuffer(44 + pcm.length);
  const v = new DataView(buf);
  const str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + pcm.length, true); str(8, 'WAVE');
  str(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sampleRate, true); v.setUint32(28, sampleRate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  str(36, 'data'); v.setUint32(40, pcm.length, true);
  new Uint8Array(buf, 44).set(pcm);
  return buf;
}

async function geminiTts(text: string, slow: boolean): Promise<{ audio: ArrayBuffer; type: string }> {
  let last: unknown = new TtsError('failed', 'Gemini TTS failed');
  for (const model of GEMINI_TTS_MODELS()) {
    try { return await geminiTtsWith(model, text, slow); } catch (err) {
      last = err;
      // Try the next model on a rate limit or a model error; stop on a bad key.
      if (err instanceof TtsError && err.code === 'auth') break;
    }
  }
  throw last;
}

async function geminiTtsWith(model: string, text: string, slow: boolean): Promise<{ audio: ArrayBuffer; type: string }> {
  const style = slow ? 'Read this slowly, clearly and warmly for an older listener' : 'Read this clearly and warmly for an older listener';
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY!, 'content-type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `${style}: ${text}` }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: GEMINI_VOICE() } } },
      },
    }),
    signal: AbortSignal.timeout(20_000),
  });
  if (res.status === 429) throw new TtsError('quota', 'Gemini TTS rate limit');
  if (res.status === 401 || res.status === 403) throw new TtsError('auth', 'Gemini key rejected');
  if (!res.ok) throw new TtsError('failed', `Gemini TTS HTTP ${res.status}`);
  const data = (await res.json()) as { candidates?: { content?: { parts?: { inlineData?: { data: string; mimeType: string } }[] } }[] };
  const inline = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
  if (!inline) throw new TtsError('failed', 'Gemini TTS returned no audio');
  const rate = Number(/rate=(\d+)/.exec(inline.mimeType)?.[1] ?? 24000);
  const pcm = Uint8Array.from(atob(inline.data), (c) => c.charCodeAt(0));
  return { audio: pcmToWav(pcm, rate), type: 'audio/wav' };
}

/* ---------------- Public ---------------- */

export async function synthesize(text: string, lang: Lang, slow: boolean, voiceId?: string): Promise<{ audio: ArrayBuffer; type: string }> {
  let lastError: unknown = new TtsError('not_configured', 'No voice provider configured');
  if (process.env.ELEVENLABS_API_KEY && Date.now() > elevenPausedUntil) {
    try { return await elevenLabs(text, lang, slow, voiceId); } catch (err) { lastError = err; }
  }
  if (process.env.GEMINI_API_KEY) {
    try { return await geminiTts(text, slow); } catch (err) { lastError = err; }
  }
  throw lastError instanceof TtsError ? lastError : new TtsError('failed', String(lastError));
}
