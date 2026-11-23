import type { Lang } from '@/types/content';
import { matchKnowledge } from './knowledgeMatcher';
import type { AssistantAnswer } from './types';
import { containsSensitiveData, detectLanguage } from '@/services/security/scamRules';

export class SensitiveDataError extends Error {}

export interface AssistantResult extends AssistantAnswer { offline?: boolean }

function localLang(question: string, uiLang: Lang): Lang {
  const d = detectLanguage(question);
  return d === 'hi' && (uiLang === 'hinglish' || uiLang === 'gbm') ? uiLang : d;
}

/**
 * Ask the assistant. Uses the backend AI when reachable; otherwise answers
 * from the built-in guide and labels the answer accordingly.
 */
/** `persona`: gender of the chosen voice, so Saathi's grammar matches it. */
export async function askAssistant(question: string, uiLang: Lang, history: { role: 'user' | 'assistant'; text: string }[], persona: 'female' | 'male' = 'female'): Promise<AssistantResult> {
  if (containsSensitiveData(question)) throw new SensitiveDataError();

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { ...matchKnowledge(question, localLang(question, uiLang)), offline: true };
  }

  try {
    const res = await fetch('/api/assistant', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question, uiLang, history, persona }),
    });
    if (res.status === 400) {
      const body = await res.json().catch(() => ({}));
      if (body.error === 'sensitive') throw new SensitiveDataError();
    }
    if (!res.ok) throw new Error(`http_${res.status}`);
    return (await res.json()) as AssistantResult;
  } catch (err) {
    if (err instanceof SensitiveDataError) throw err;
    return { ...matchKnowledge(question, localLang(question, uiLang)), fallback: true };
  }
}

export async function fetchHealth(): Promise<{ ai: boolean } | null> {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
