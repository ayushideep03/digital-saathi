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

export function ask(question: string, lang: AssistantAnswer['language'], history: { role: 'user' | 'assistant'; text: string }[]) {
  return aiProvider() === 'gemini' ? askGemini(question, lang, history) : askClaude(question, lang, history);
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
