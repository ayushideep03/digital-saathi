/**
 * Chooses the AI provider: Gemini if GEMINI_API_KEY is set, otherwise Claude
 * if ANTHROPIC_API_KEY is set, otherwise none (the built-in guide answers).
 */
import { askClaude, claudeConfigured, claudeJson, explainMessageWithClaude, MODEL as CLAUDE_MODEL } from './claude.js';
import { askGemini, describeGeminiError, explainMessageWithGemini, geminiConfigured, geminiJson, geminiModel } from './gemini.js';
import type { AssistantAnswer } from '../src/services/ai/types.js';

export type Provider = 'gemini' | 'claude' | null;

export function aiProvider(): Provider {
  if (geminiConfigured()) return 'gemini';
  if (claudeConfigured()) return 'claude';
  return null;
}

export function aiConfigured(): boolean {
  return aiProvider() !== null;
}

export function aiModel(): string | null {
  const p = aiProvider();
  return p === 'gemini' ? geminiModel() : p === 'claude' ? CLAUDE_MODEL : null;
}

/** Writing system each language must use. */
const SCRIPT: Partial<Record<AssistantAnswer['language'], { re: RegExp; name: string }>> = {
  ur: { re: /[\u0600-\u06FF]/, name: 'Urdu (Perso-Arabic)' },
  hi: { re: /[\u0900-\u097F]/, name: 'Devanagari' },
  gbm: { re: /[\u0900-\u097F]/, name: 'Devanagari' },
};

export async function ask(question: string, lang: AssistantAnswer['language'], history: { role: 'user' | 'assistant'; text: string }[]) {
  const call = (q: string) => (aiProvider() === 'gemini' ? askGemini(q, lang, history) : askClaude(q, lang, history));
  const answer = await call(question);
  // Models occasionally answer Urdu/Hindi in Roman letters; retry once with a firm reminder.
  const script = SCRIPT[lang];
  if (script && !script.re.test(answer.intro + answer.steps.join(' '))) {
    const retry = await call(`${question}\n\nIMPORTANT: write the entire answer in ${script.name} script, not in Roman/English letters.`);
    if (script.re.test(retry.intro + retry.steps.join(' '))) return retry;
  }
  return answer;
}

export function explainMessage(message: string, lang: AssistantAnswer['language'], level: string, signals: string[]) {
  return aiProvider() === 'gemini' ? explainMessageWithGemini(message, lang, level, signals) : explainMessageWithClaude(message, lang, level, signals);
}

export function describeError(err: unknown): string {
  return aiProvider() === 'gemini' ? describeGeminiError(err) : err instanceof Error ? err.message : 'ai_error';
}

export function jsonCompletion(system: string, user: string, schema: Record<string, unknown>): Promise<string> {
  return aiProvider() === 'gemini' ? geminiJson(system, user, schema) : claudeJson(system, user, schema);
}
