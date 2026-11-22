import { useCallback } from 'react';
import { store } from '@/services/data';
import type { LessonProgress } from '@/services/data/types';
import { useAuth } from '@/context/AuthContext';
import { useData } from './useData';

/** The current learner's lesson progress, with helpers to update it. */
export function useProgress() {
  const { userId } = useAuth();
  const { data, loading, reload } = useData(() => (userId ? store.getProgress(userId) : Promise.resolve([])), [userId]);
  const progress = data ?? [];
  const byLesson = new Map(progress.map((p) => [p.lessonId, p]));

  const update = useCallback(async (lessonId: string, patch: Partial<LessonProgress>) => {
    if (!userId) return;
    const existing = byLesson.get(lessonId);
    const t = new Date().toISOString();
    await store.saveProgress({
      userId, lessonId,
      completionStatus: existing?.completionStatus ?? 'in_progress',
      quizScore: existing?.quizScore ?? null,
      practiced: existing?.practiced ?? false,
      practicalAssessmentStatus: existing?.practicalAssessmentStatus ?? 'not_assessed',
      completedAt: existing?.completedAt,
      ...patch,
      updatedAt: t,
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, data]);

  return { progress, byLesson, loading, update, reload };
}
