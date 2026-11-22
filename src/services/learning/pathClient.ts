import { allLessons } from '@/content';
import type { LearningPlan } from '@/services/data/types';
import type { Lang, ModuleId } from '@/types/content';
import { buildRulePath } from './path';

/**
 * Builds the learner's plan: AI-personalised when available, otherwise the
 * rule-based plan (works offline). Reason codes from the rules are shown with
 * translated labels; AI reasons are already in the learner's language.
 */
export async function createPlan(answers: Record<string, string | number>, goals: ModuleId[], lang: Lang, previous: LearningPlan | null): Promise<LearningPlan> {
  const draft = buildRulePath(answers, goals, allLessons.map((l) => l.id));
  const now = new Date().toISOString();
  const history = [...(previous?.history ?? []), { score: draft.baselineScore, date: now }];
  const base = { createdAt: now, answers, goals, lang, history, baselineScore: history[0].score };

  if (typeof navigator === 'undefined' || navigator.onLine) {
    try {
      const res = await fetch('/api/learning-path', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ answers, goals, lang }),
      });
      if (res.ok) {
        const ai = (await res.json()) as { lessonIds: string[]; reasons: Record<string, string>; message: string };
        if (Array.isArray(ai.lessonIds) && ai.lessonIds.length) {
          return { ...base, lessonIds: ai.lessonIds, reasons: ai.reasons ?? {}, message: ai.message ?? '', source: 'ai' };
        }
      }
    } catch { /* fall back to rules */ }
  }
  return { ...base, lessonIds: draft.lessonIds, reasons: draft.reasons, message: '', source: 'rules' };
}
