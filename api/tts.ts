/** POST /api/tts — natural voice audio for a short piece of text (ElevenLabs, then Gemini). */
import { cleanText, clientIp, isLang, json, rateLimit, readJson } from '../server/http.js';
import { isVoiceId, synthesize, TtsError, ttsConfigured, voiceRetryAfter } from '../server/tts.js';
import { isGeminiVoice } from '../src/services/speech/geminiVoices.js';

export async function POST(req: Request): Promise<Response> {
  if (!ttsConfigured()) return json({ error: 'tts_not_configured' }, 501);
  const rl = rateLimit(`tts:${clientIp(req)}`, 30, 60_000);
  if (!rl.ok) return json({ error: 'rate_limited' }, 429, { 'retry-after': String(rl.retryAfter) });

  let body: Record<string, unknown>;
  try {
    body = (await readJson(req, 12_000)) as Record<string, unknown>;
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }
  const text = cleanText(body.text, 600);
  if (!text) return json({ error: 'invalid_text' }, 400);
  const lang = isLang(body.lang) ? body.lang : 'en';

  try {
    const { audio, type } = await synthesize(text, lang, body.slow === true, isVoiceId(body.voice) ? body.voice : undefined, isGeminiVoice(body.gvoice) ? body.gvoice : undefined, body.provider === 'gemini');
    return new Response(audio, { status: 200, headers: { 'content-type': type, 'cache-control': 'private, max-age=86400' } });
  } catch (err) {
    const code = err instanceof TtsError ? err.code : 'failed';
    console.error('tts_error', code);
    // 503 tells the client to use the browser voice instead. When every natural
    // voice is out of allowance, say for how long so the phone stops asking.
    const retry = voiceRetryAfter();
    return json({ error: retry ? 'tts_quota' : `tts_${code}`, retryAfter: retry }, 503, retry ? { 'retry-after': String(retry) } : {});
  }
}
