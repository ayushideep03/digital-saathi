/**
 * "Digital independence" progress: one percentage plus a status per area.
 * Area score = 70% lessons completed + 30% practised (pretend phone or own phone).
 * A volunteer-observed skill counts as fully practised for its lesson.
 */
import { MODULE_ORDER, lessonsByModule } from '@/content';
import type { LessonProgress } from '@/services/data/types';
import type { ModuleId } from '@/types/content';

export type AreaStatus = 'completed' | 'needsPractice' | 'inProgress' | 'notStarted';

export interface AreaProgress { module: ModuleId; score: number; status: AreaStatus; done: number; total: number }

export function independence(byLesson: Map<string, LessonProgress>): { overall: number; areas: AreaProgress[] } {
  const areas = MODULE_ORDER.map((module) => {
    const lessons = lessonsByModule[module];
    const ps = lessons.map((l) => byLesson.get(l.id));
    const done = ps.filter((p) => p?.completionStatus === 'completed').length;
    const practised = ps.filter((p) => p?.practiced || !!p?.exerciseDoneAt || p?.practicalAssessmentStatus === 'demonstrated').length;
    const started = ps.some((p) => p && (p.completionStatus !== 'not_started' || p.practiced || !!p.exerciseDoneAt));
    const score = Math.round(((done / lessons.length) * 0.7 + (practised / lessons.length) * 0.3) * 100);
    let status: AreaStatus = 'notStarted';
    if (done === lessons.length) status = practised > 0 ? 'completed' : 'needsPractice';
    else if (started) status = done > 0 && practised === 0 ? 'needsPractice' : 'inProgress';
    return { module, score, status, done, total: lessons.length };
  });
  const overall = Math.round(areas.reduce((s, a) => s + a.score, 0) / areas.length);
  return { overall, areas };
}
