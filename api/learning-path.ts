/** POST /api/learning-path — builds a personalised learning path from the check-up. */
import { aiConfigured, describeError } from '../server/ai.js';
import { clientIp, isLang, json, rateLimit, readJson } from '../server/http.js';
import { aiLearningPath } from '../server/learningPath.js';
import { assessmentQuestions, goalOptions } from '../src/content/assessment.js';
import type { ModuleId } from '../src/types/content.js';

export async function POST(req: Request): Promise<Response> {
  const rl = rateLimit(`path:${clientIp(req)}`, 6, 60_000);
  if (!rl.ok) return json({ error: 'rate_limited' }, 429, { 'retry-after': String(rl.retryAfter) });
  if (!aiConfigured()) return json({ error: 'ai_not_configured' }, 501);

  let body: Record<string, unknown>;
  try {
    body = (await readJson(req, 6_000)) as Record<string, unknown>;
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }
  // Accept only known questions and valid answers.
  const raw = (body.answers && typeof body.answers === 'object' ? body.answers : {}) as Record<string, unknown>;
  const answers: Record<string, string | number> = {};
  for (const q of assessmentQuestions) {
    const a = raw[q.id];
    if (q.kind === 'self' && (a === 'yes' || a === 'help' || a === 'no')) answers[q.id] = a;
    if (q.kind === 'knowledge' && typeof a === 'number' && Number.isInteger(a) && a >= 0 && a < q.options.length) answers[q.id] = a;
  }
  const goals = (Array.isArray(body.goals) ? body.goals : []).filter((g): g is ModuleId => goalOptions.some((o) => o.id === g));
  const lang = isLang(body.lang) ? body.lang : 'en';

  try {
    const { ai } = await aiLearningPath(answers, goals, lang);
    return json(ai);
  } catch (err) {
    console.error('path_ai_error', describeError(err));
    return json({ error: 'ai_failed' }, 502);
  }
}
