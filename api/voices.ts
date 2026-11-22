/**
 * GET /api/voices            — ElevenLabs voices you can choose, plus credit status.
 * GET /api/voices?preview=ID — that voice's free sample clip (audio).
 */
import { clientIp, json, rateLimit } from '../server/http.js';
import { isVoiceId } from '../server/tts.js';
import { creditStatus, defaultVoiceId, listVoices, previewAudio, voicesConfigured } from '../server/voices.js';

export async function GET(req: Request): Promise<Response> {
  if (!voicesConfigured()) return json({ error: 'voices_not_configured' }, 501);
  const rl = rateLimit(`voices:${clientIp(req)}`, 40, 60_000);
  if (!rl.ok) return json({ error: 'rate_limited' }, 429, { 'retry-after': String(rl.retryAfter) });

  const preview = new URL(req.url, 'http://local').searchParams.get('preview');
  try {
    if (preview !== null) {
      if (!isVoiceId(preview)) return json({ error: 'invalid_voice' }, 400);
      const clip = await previewAudio(preview);
      if (!clip) return json({ error: 'no_preview' }, 404);
      return new Response(clip.audio, { status: 200, headers: { 'content-type': clip.type, 'cache-control': 'private, max-age=86400' } });
    }
    const [voices, credits] = await Promise.all([listVoices(), creditStatus()]);
    return json({ voices, defaultId: defaultVoiceId(), credits });
  } catch (err) {
    console.error('voices_error', err instanceof Error ? err.message : 'unknown');
    return json({ error: 'voices_failed' }, 503);
  }
}
