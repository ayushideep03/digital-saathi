/** GET /api/health — tells the app which backend services are configured. */
import { aiConfigured, aiModel, aiProvider } from '../server/ai.js';
import { ttsConfigured } from '../server/tts.js';
import { json } from '../server/http.js';

export function GET(): Response {
  return json({ ok: true, ai: aiConfigured(), provider: aiProvider(), model: aiModel(), tts: ttsConfigured() });
}
