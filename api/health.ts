/** GET /api/health — tells the app which backend services are configured. */
import { aiConfigured, MODEL } from '../server/claude.js';
import { json } from '../server/http.js';

export function GET(): Response {
  return json({ ok: true, ai: aiConfigured(), model: aiConfigured() ? MODEL : null });
}
