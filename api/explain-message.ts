/**
 * POST /api/explain-message — plain-language explanation of a message-check result.
 * The warning signs themselves come from the rule engine (run on the device);
 * this endpoint only adds a simple explanation. Messages are not stored or logged.
 */
import { aiConfigured, explainMessageWithClaude } from '../server/claude.js';
import { cleanText, clientIp, isLang, json, rateLimit, readJson } from '../server/http.js';
import { analyzeMessage, redact } from '../src/services/security/scamRules.js';

export async function POST(req: Request): Promise<Response> {
  const rl = rateLimit(`explain:${clientIp(req)}`, 10, 60_000);
  if (!rl.ok) return json({ error: 'rate_limited' }, 429, { 'retry-after': String(rl.retryAfter) });

  let body: Record<string, unknown>;
  try {
    body = (await readJson(req, 12_000)) as Record<string, unknown>;
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }
  const message = cleanText(body.message, 2000);
  if (!message) return json({ error: 'invalid_message' }, 400);
  const lang = isLang(body.lang) ? body.lang : 'en';

  // Re-run the rules server-side rather than trusting client-supplied results.
  const result = analyzeMessage(message);
  if (!aiConfigured()) return json({ configured: false, result });

  try {
    const explanation = await explainMessageWithClaude(redact(message), lang, result.level, result.signals.map((s) => s.id));
    return json({ configured: true, result, explanation });
  } catch (err) {
    console.error('explain_ai_error', err instanceof Error ? err.message : 'unknown');
    return json({ configured: true, result, error: 'ai_failed' }, 502);
  }
}
