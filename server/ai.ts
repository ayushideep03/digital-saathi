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

/** How Saathi refers to itself, matching the chosen voice. */
export type Persona = 'female' | 'male';
const PERSONA_NOTE: Record<Persona, string> = {
  female: "Saathi's voice is a woman's: when referring to yourself use feminine first-person forms, e.g. Hindi \"मैं बताती हूँ, समझाती हूँ, मदद करूँगी\", Hinglish \"main batati hoon, madad karungi\", Urdu \"میں بتاتی ہوں، مدد کروں گی\", Garhwali \"मि बतौंदि छौं\". Never use masculine forms for yourself.",
  male: "Saathi's voice is a man's: when referring to yourself use masculine first-person forms, e.g. Hindi \"मैं बताता हूँ, समझाता हूँ, मदद करूँगा\", Hinglish \"main batata hoon, madad karunga\", Urdu \"میں بتاتا ہوں، مدد کروں گا\", Garhwali \"मि बतौंदु छौं\". Never use feminine forms for yourself.",
};

export async function ask(question: string, lang: AssistantAnswer['language'], history: { role: 'user' | 'assistant'; text: string }[], persona: Persona = 'female') {
  const withPersona = (q: string) => `${q}\n\n(${PERSONA_NOTE[persona]})`;
  const call = (q: string) => (aiProvider() === 'gemini' ? askGemini(withPersona(q), lang, history) : askClaude(withPersona(q), lang, history));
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
