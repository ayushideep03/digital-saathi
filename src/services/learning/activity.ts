/**
 * What the learner has actually done, worked out from their progress records.
 * Lessons (read, listen, quiz) and practice exercises (on the pretend phone)
 * are counted separately.
 */
import { allLessons, getLesson } from '../../content';
import { practiceSims } from '../../content/practice';
import type { LessonProgress } from '../data/types';

type Lesson = NonNullable<ReturnType<typeof getLesson>>;

/**
 * When the learner last opened a lesson. Older records have no `viewedAt`:
 * records created only by finishing an exercise (practised, never opened)
 * do not count as opened; other started lessons fall back to `updatedAt`.
 */
export function lastOpened(p: LessonProgress): string | undefined {
  if (p.viewedAt) return p.viewedAt;
  if (p.completionStatus === 'not_started') return undefined;
  if (p.practiced && p.completionStatus === 'in_progress') return undefined;
  return p.updatedAt;
}

/** Whether this lesson's pretend-phone exercise was finished. */
export function exerciseDone(p: LessonProgress | undefined): boolean {
  if (!p) return false;
  // Older records: an exercise set "practiced" on a lesson that was never opened.
  return !!p.exerciseDoneAt || (p.practiced && !p.viewedAt);
}

export interface Activity {
  /** Opened lessons, most recent first. */
  opened: { lesson: Lesson; progress: LessonProgress; at: string }[];
  /** The unfinished lesson opened most recently. */
  unfinished?: Lesson;
  lessonsDone: number;
  lessonsOpenCount: number;
  lessonsTotal: number;
  exercisesDone: number;
  exercisesTotal: number;
}

export function activity(progress: LessonProgress[]): Activity {
  const byLesson = new Map(progress.map((p) => [p.lessonId, p]));
  const opened = progress
    .map((p) => ({ lesson: getLesson(p.lessonId), progress: p, at: lastOpened(p) }))
    .filter((x): x is { lesson: Lesson; progress: LessonProgress; at: string } => !!x.lesson && !!x.at)
    .sort((a, b) => b.at.localeCompare(a.at));
  return {
    opened,
    unfinished: opened.find((x) => x.progress.completionStatus === 'in_progress')?.lesson,
    lessonsDone: progress.filter((p) => p.completionStatus === 'completed' && getLesson(p.lessonId)).length,
    lessonsOpenCount: opened.filter((x) => x.progress.completionStatus === 'in_progress').length,
    lessonsTotal: allLessons.length,
    exercisesDone: practiceSims.filter((s) => exerciseDone(byLesson.get(s.lessonId))).length,
    exercisesTotal: practiceSims.length,
  };
}

export type LessonState = 'completed' | 'inProgress' | 'notStarted';

/** A lesson's real state: practising its exercise alone does not start it. */
export function lessonState(p: LessonProgress | undefined): LessonState {
  if (!p) return 'notStarted';
  if (p.completionStatus === 'completed') return 'completed';
  return lastOpened(p) ? 'inProgress' : 'notStarted';
}
