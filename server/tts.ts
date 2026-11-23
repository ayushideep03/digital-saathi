/**
 * Natural-voice text-to-speech (server-side; API keys never reach the browser).
 *
 * Order: ElevenLabs (if configured and has credits) → Gemini TTS (if a Gemini
 * key is set). If neither works the client uses the browser's built-in voice.
 */
import { DEFAULT_ELEVEN_VOICE, DEFAULT_GEMINI_VOICE } from '../src/services/speech/geminiVoices.js';

type Lang = 'en' | 'hi' | 'hinglish' | 'ur' | 'gbm';

export class TtsError extends Error {
  constructor(public code: 'quota' | 'auth' | 'failed' | 'not_configured', message: string) { super(message); }
}

export function ttsConfigured(): boolean {
  return !!(process.env.ELEVENLABS_API_KEY || process.env.GEMINI_API_KEY);
}

/* ---------------- ElevenLabs ---------------- */

/** Multilingual voice (English, Hindi, Urdu). Override with ELEVENLABS_VOICE_ID. */
const ELEVEN_DEFAULT_VOICE = DEFAULT_ELEVEN_VOICE.female;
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
      elevenPausedUntil = Date.now() + 6 * 3600_000;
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
const GEMINI_VOICE = () => process.env.GEMINI_TTS_VOICE || DEFAULT_GEMINI_VOICE;

/** Builds a 16-bit mono WAV file from PCM samples. */
function wavFile(samples: Int16Array, sampleRate: number): ArrayBuffer {
  const bytes = samples.length * 2;
  const buf = new ArrayBuffer(44 + bytes);
  const v = new DataView(buf);
  const str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + bytes, true); str(8, 'WAVE');
  str(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sampleRate, true); v.setUint32(28, sampleRate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  str(36, 'data'); v.setUint32(40, bytes, true);
  new Int16Array(buf, 44).set(samples);
  return buf;
}

/**
 * Gemini returns either raw 16-bit PCM ("audio/L16;rate=24000") or a complete
 * WAV file — which may carry extra chunks after the audio (e.g. a "C2PA"
 * content-credentials block). Playing those bytes as sound causes a click at
 * the start and a burst of noise at the end, so only the real samples are kept.
 */
export function extractPcm(raw: Uint8Array, mimeType: string): { samples: Int16Array; rate: number } {
  const tag = (o: number) => String.fromCharCode(raw[o], raw[o + 1], raw[o + 2], raw[o + 3]);
  let rate = Number(/rate=(\d+)/i.exec(mimeType)?.[1] ?? 24000);
  let start = 0;
  let end = raw.length;
  if (raw.length > 12 && tag(0) === 'RIFF' && tag(8) === 'WAVE') {
    const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
    let i = 12;
    start = -1;
    while (i + 8 <= raw.length) {
      const id = tag(i);
      const size = v.getUint32(i + 4, true);
      if (id === 'fmt ') rate = v.getUint32(i + 12, true);
      if (id === 'data') { start = i + 8; end = Math.min(raw.length, start + size); break; }
      i += 8 + size + (size & 1);
    }
    if (start < 0) throw new TtsError('failed', 'WAV without audio data');
  }
  const len = Math.floor((end - start) / 2);
  const samples = new Int16Array(len);
  const v = new DataView(raw.buffer, raw.byteOffset + start, len * 2);
  for (let k = 0; k < len; k++) samples[k] = v.getInt16(k * 2, true);
  return { samples, rate };
}

/** Trims silent tails and fades in/out briefly so clips never start or end with a click. */
export function smooth(samples: Int16Array, rate: number): Int16Array {
  let last = samples.length - 1;
  while (last > 0 && Math.abs(samples[last]) < 40) last--;
  const keep = Math.min(samples.length, last + 1 + Math.round(rate * 0.12)); // keep a little natural pause
  const out = samples.slice(0, keep);
  const fadeIn = Math.min(out.length, Math.round(rate * 0.008));
  const fadeOut = Math.min(out.length, Math.round(rate * 0.03));
  for (let k = 0; k < fadeIn; k++) out[k] = Math.round(out[k] * (k / fadeIn));
  for (let k = 0; k < fadeOut; k++) { const j = out.length - 1 - k; out[j] = Math.round(out[j] * (k / fadeOut)); }
  return out;
}

/** Time after which no further model is tried for the current request. */
let budgetEnd = Infinity;

/** Models out of daily/minute allowance, skipped until this time. */
const geminiPausedUntil = new Map<string, number>();

async function geminiTts(text: string, voice: string): Promise<{ audio: ArrayBuffer; type: string }> {
  let last: unknown = new TtsError('quota', 'All Gemini voice models are out of allowance');
  for (const model of GEMINI_TTS_MODELS()) {
    if ((geminiPausedUntil.get(model) ?? 0) > Date.now()) continue;
    if (Date.now() > budgetEnd) break;
    try { return await geminiTtsWith(model, text, voice); } catch (err) {
      last = err;
      // Try the next model on a rate limit or a model error; stop on a bad key.
      if (err instanceof TtsError && err.code === 'auth') break;
    }
  }
  throw last;
}

async function geminiTtsWith(model: string, text: string, voice: string): Promise<{ audio: ArrayBuffer; type: string }> {
  // Only the text is sent: any instruction in the prompt risks being read aloud.
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY!, 'content-type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } },
      },
    }),
    signal: AbortSignal.timeout(20_000),
  });
  if (res.status === 429) {
    // Skip this model until Google says it can be used again (daily limit → hours).
    const body = await res.text().catch(() => '');
    const secs = Number(/"retryDelay":\s*"(\d+)/.exec(body)?.[1] ?? 60);
    geminiPausedUntil.set(model, Date.now() + Math.min(secs, 24 * 3600) * 1000);
    throw new TtsError('quota', `Gemini TTS rate limit (${model})`);
  }
  if (res.status === 401 || res.status === 403) throw new TtsError('auth', 'Gemini key rejected');
  if (!res.ok) throw new TtsError('failed', `Gemini TTS HTTP ${res.status}`);
  const data = (await res.json()) as { candidates?: { content?: { parts?: { inlineData?: { data: string; mimeType: string } }[] } }[] };
  const inline = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
  if (!inline) throw new TtsError('failed', 'Gemini TTS returned no audio');
  const raw = Uint8Array.from(atob(inline.data), (c) => c.charCodeAt(0));
  const { samples, rate } = extractPcm(raw, inline.mimeType);
  return { audio: wavFile(smooth(samples, rate), rate), type: 'audio/wav' };
}

/* ---------------- Public ---------------- */

/** Recently made clips (per server instance), so repeated text does not use up the voice allowance. */
const recent = new Map<string, { audio: ArrayBuffer; type: string }>();

/**
 * Seconds until a natural voice may be available again, when every provider is
 * paused (quota used up). Null if one could work now.
 */
export function voiceRetryAfter(): number | null {
  const now = Date.now();
  const waits: number[] = [];
  if (process.env.ELEVENLABS_API_KEY) { if (elevenPausedUntil <= now) return null; waits.push(elevenPausedUntil - now); }
  if (process.env.GEMINI_API_KEY) {
    for (const m of GEMINI_TTS_MODELS()) {
      const until = geminiPausedUntil.get(m) ?? 0;
      if (until <= now) return null;
      waits.push(until - now);
    }
  }
  return waits.length ? Math.ceil(Math.min(...waits) / 1000) : null;
}

export async function synthesize(text: string, lang: Lang, slow: boolean, voiceId?: string, geminiVoice?: string, geminiOnly = false): Promise<{ audio: ArrayBuffer; type: string }> {
  const key = `${geminiOnly ? 'g' : ''}|${voiceId ?? ''}|${geminiVoice ?? ''}|${lang}|${slow ? 's' : 'n'}|${text}`;
  const hit = recent.get(key);
  if (hit) return hit;
  const clip = await synthesizeFresh(text, lang, slow, voiceId, geminiVoice, geminiOnly);
  recent.set(key, clip);
  if (recent.size > 80) recent.delete(recent.keys().next().value!);
  return clip;
}

async function synthesizeFresh(text: string, lang: Lang, slow: boolean, voiceId?: string, geminiVoice?: string, geminiOnly = false): Promise<{ audio: ArrayBuffer; type: string }> {
  // Stay well inside the 60 s function limit: no new provider/model after 40 s.
  budgetEnd = Date.now() + 40_000;
  let lastError: unknown = new TtsError('not_configured', 'No voice provider configured');
  if (!geminiOnly && process.env.ELEVENLABS_API_KEY && Date.now() > elevenPausedUntil) {
    try { return await elevenLabs(text, lang, slow, voiceId); } catch (err) { lastError = err; }
  }
  if (process.env.GEMINI_API_KEY) {
    try { return await geminiTts(text, geminiVoice || GEMINI_VOICE()); } catch (err) { lastError = err; }
  }
  throw lastError instanceof TtsError ? lastError : new TtsError('failed', String(lastError));
}
