/**
 * Rule-based personalised learning path. Works offline and is the fallback when
 * the AI is unavailable; the AI version (server/learningPath.ts) starts from it.
 */
import { assessmentQuestions, type SelfRating } from '../../content/assessment.js';
import type { ModuleId } from '../../types/content.js';

export type ReasonCode = 'safetyGap' | 'notYet' | 'withHelp' | 'goal' | 'refresh';

export interface PathDraft {
  lessonIds: string[];
  reasons: Record<string, ReasonCode>;
  baselineScore: number;
  /** Lessons that must stay in any AI-adjusted plan (knowledge gaps). */
  mustInclude: string[];
  strengths: ModuleId[];
  gaps: ModuleId[];
}

const MODULE_LESSON_PREFIX: Record<ModuleId, string> = { smartphone: 'm1-', whatsapp: 'm2-', payments: 'm3-', government: 'm4-', safety: 'm5-', everyday: 'm6-' };
export const MAX_PATH = 12;

/** Score 0–100: self-ratings (yes 2, help 1, no 0) and knowledge answers (correct 2). */
export function baselineScore(answers: Record<string, string | number>): number {
  let got = 0;
  let max = 0;
  for (const q of assessmentQuestions) {
    max += 2;
    const a = answers[q.id];
    if (q.kind === 'self') got += a === 'yes' ? 2 : a === 'help' ? 1 : 0;
    else got += a === q.correctIndex ? 2 : 0;
  }
  return max ? Math.round((got / max) * 100) : 0;
}

export function buildRulePath(answers: Record<string, string | number>, goals: ModuleId[], allLessonIds: string[]): PathDraft {
  const priority = new Map<string, { p: number; reason: ReasonCode; order: number }>();
  let order = 0;
  const add = (id: string, p: number, reason: ReasonCode) => {
    const cur = priority.get(id);
    if (!cur || p > cur.p) priority.set(id, { p, reason, order: cur?.order ?? order++ });
  };

  const known = new Set<string>();
  const mustInclude: string[] = [];
  const need: Partial<Record<ModuleId, number>> = {};
  const strengths = new Set<ModuleId>();

  for (const q of assessmentQuestions) {
    const a = answers[q.id];
    if (q.kind === 'knowledge') {
      if (a !== q.correctIndex) {
        q.lessons.forEach((l) => { add(l, 4, 'safetyGap'); mustInclude.push(l); });
        need[q.module] = (need[q.module] ?? 0) + 2;
      }
      continue;
    }
    const rating = a as SelfRating | undefined;
    if (rating === 'yes') { q.lessons.forEach((l) => known.add(l)); strengths.add(q.module); continue; }
    const p = rating === 'help' ? 2 : 3;
    q.lessons.forEach((l, i) => add(l, p - i * 0.01, rating === 'help' ? 'withHelp' : 'notYet'));
    need[q.module] = (need[q.module] ?? 0) + (rating === 'help' ? 1 : 2);
  }

  // Goals: lessons of the chosen topics that the learner can't already do.
  for (const g of goals) {
    allLessonIds.filter((l) => l.startsWith(MODULE_LESSON_PREFIX[g]) && !known.has(l)).forEach((l) => add(l, 1.5, 'goal'));
  }

  // Already confident everywhere: suggest safety refreshers so the path is never empty.
  if (priority.size === 0) ['m5-otp-pin', 'm5-fake-calls', 'm5-suspicious-links', 'm3-suspicious-requests'].forEach((l) => add(l, 1, 'refresh'));

  const lessonIds = [...priority.entries()]
    .sort((a, b) => b[1].p - a[1].p || a[1].order - b[1].order)
    .map(([id]) => id)
    .filter((id) => allLessonIds.includes(id))
    .slice(0, MAX_PATH);
  // Knowledge gaps always stay in, even if the list is long.
  for (const m of mustInclude) if (!lessonIds.includes(m)) lessonIds.splice(Math.min(lessonIds.length, 3), 0, m);

  const reasons = Object.fromEntries(lessonIds.map((id) => [id, priority.get(id)?.reason ?? 'goal'])) as Record<string, ReasonCode>;
  const gaps = (Object.entries(need) as [ModuleId, number][]).sort((a, b) => b[1] - a[1]).map(([m]) => m);
  for (const g of gaps) strengths.delete(g);
  return { lessonIds, reasons, baselineScore: baselineScore(answers), mustInclude: [...new Set(mustInclude)], strengths: [...strengths], gaps };
}
