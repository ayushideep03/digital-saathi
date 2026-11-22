/**
 * Google Gemini integration (server-side only; the key never reaches the browser).
 * Uses the same instructions, answer schema and validation as the Claude provider.
 */
import { GoogleGenAI, ApiError, ThinkingLevel } from '@google/genai';
import { ANSWER_SCHEMA, ASSISTANT_SYSTEM, EXPLAIN_SYSTEM, LANG_NAME, toAnswer } from './claude.js';
import type { AssistantAnswer } from '../src/services/ai/types.js';

export function geminiModel(): string {
  return process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
}

export function geminiConfigured(): boolean {
  return !!process.env.GEMINI_API_KEY;
}

/** Backup model used if the main one is overloaded. Override with GEMINI_FALLBACK_MODEL. */
function fallbackModel(): string {
  return process.env.GEMINI_FALLBACK_MODEL || 'gemini-flash-lite-latest';
}

function isTransient(err: unknown): boolean {
  return err instanceof ApiError ? [429, 500, 502, 503, 504].includes(err.status) : false;
}

/**
 * Calls Gemini with up to 2 quick retries on temporary errors (overloaded,
 * rate limited), then once more with the backup model.
 */
async function withRetry<T>(call: (model: string) => Promise<T>): Promise<T> {
  let lastErr: unknown;
  for (const [attempt, model] of [geminiModel(), geminiModel(), geminiModel(), fallbackModel()].entries()) {
    try {
      return await call(model);
    } catch (err) {
      lastErr = err;
      if (!isTransient(err)) throw err;
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  throw lastErr;
}

let client: GoogleGenAI | null = null;
function getClient() {
  if (!client) client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  return client;
}

export async function askGemini(
  question: string,
  replyLang: AssistantAnswer['language'],
  history: { role: 'user' | 'assistant'; text: string }[],
): Promise<AssistantAnswer> {
  const contents = [
    ...history.map((h) => ({ role: h.role === 'assistant' ? 'model' : 'user', parts: [{ text: h.text }] })),
    { role: 'user', parts: [{ text: `${question}\n\n(Reply in ${LANG_NAME[replyLang]}.)` }] },
  ];
  const res = await withRetry((model) => getClient().models.generateContent({
    model,
    contents,
    config: {
      systemInstruction: ASSISTANT_SYSTEM,
      responseMimeType: 'application/json',
      responseJsonSchema: ANSWER_SCHEMA,
      temperature: 0.3,
      maxOutputTokens: 4000,
      // Flash-Lite with minimal thinking answers in ~2 s, which matters for older users.
      thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
      abortSignal: AbortSignal.timeout(30_000),
    },
  }));
  const text = res.text;
  if (!text) throw new Error(`gemini_empty_${res.candidates?.[0]?.finishReason ?? 'unknown'}`);
  return toAnswer(text, replyLang);
}

export async function explainMessageWithGemini(message: string, lang: AssistantAnswer['language'], level: string, signals: string[]): Promise<string> {
  const res = await withRetry((model) => getClient().models.generateContent({
    model,
    contents: [{
      role: 'user',
      parts: [{ text: `Write the explanation in ${LANG_NAME[lang]}.\nRisk level: ${level}\nWarning signs: ${signals.join(', ') || 'none'}\n<message>\n${message}\n</message>` }],
    }],
    config: { systemInstruction: EXPLAIN_SYSTEM, temperature: 0.3, maxOutputTokens: 2000, thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL }, abortSignal: AbortSignal.timeout(30_000) },
  }));
  const text = res.text?.trim();
  if (!text) throw new Error('gemini_empty');
  return text;
}

export function describeGeminiError(err: unknown): string {
  return err instanceof ApiError ? `gemini_http_${err.status}` : err instanceof Error ? err.message : 'gemini_error';
}

/** Generic structured JSON completion (used for the learning path). */
export async function geminiJson(system: string, user: string, schema: object): Promise<string> {
  const res = await withRetry((model) => getClient().models.generateContent({
    model,
    contents: [{ role: 'user', parts: [{ text: user }] }],
    config: {
      systemInstruction: system, responseMimeType: 'application/json', responseJsonSchema: schema, temperature: 0.4,
      maxOutputTokens: 4000, thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL }, abortSignal: AbortSignal.timeout(30_000),
    },
  }));
  if (!res.text) throw new Error('gemini_empty');
  return res.text;
}
