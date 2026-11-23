/** POST /api/assistant — answers a digital-literacy question. */
import { aiConfigured, ask, describeError } from '../server/ai.js';
import { cleanText, clientIp, isLang, json, rateLimit, readJson } from '../server/http.js';
import { replyLanguage } from '../server/replyLanguage.js';
import { matchKnowledge } from '../src/services/ai/knowledgeMatcher.js';
import { containsSensitiveData } from '../src/services/security/scamRules.js';

export async function POST(req: Request): Promise<Response> {
  const rl = rateLimit(`assistant:${clientIp(req)}`, 20, 60_000);
  if (!rl.ok) return json({ error: 'rate_limited' }, 429, { 'retry-after': String(rl.retryAfter) });

  let body: Record<string, unknown>;
  try {
    body = (await readJson(req, 24_000)) as Record<string, unknown>;
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }

  const question = cleanText(body.question, 500);
  if (!question) return json({ error: 'invalid_question' }, 400);
  const uiLang = isLang(body.uiLang) ? body.uiLang : 'en';
  // Never forward secrets such as an OTP or PIN to any third party.
  if (containsSensitiveData(question)) return json({ error: 'sensitive' }, 400);

  const history = Array.isArray(body.history)
    ? body.history
        .slice(-6)
        .map((h) => h as Record<string, unknown>)
        .filter((h) => (h.role === 'user' || h.role === 'assistant') && typeof h.text === 'string')
        .map((h) => ({ role: h.role as 'user' | 'assistant', text: String(h.text).slice(0, 1500) }))
    : [];
  // The conversation must start with a user turn.
  while (history.length && history[0].role !== 'user') history.shift();

  const lang = replyLanguage(question, uiLang);

  if (!aiConfigured()) return json(matchKnowledge(question, lang));

  try {
    return json(await ask(question, lang, history, body.persona === 'male' ? 'male' : 'female'));
  } catch (err) {
    console.error('assistant_ai_error', describeError(err));
    return json({ ...matchKnowledge(question, lang), fallback: true });
  }
}
