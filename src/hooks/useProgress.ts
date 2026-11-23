import { useCallback, useMemo } from 'react';
import { store } from '@/services/data';
import type { ProgressOptions, ProgressPatch } from '@/services/data/types';
import { useAuth } from '@/context/AuthContext';
import { useData } from './useData';

/** The current learner's lesson progress, with a helper to update it. */
export function useProgress() {
  const { userId } = useAuth();
  const { data, loading, error, reload } = useData(() => (userId ? store.getProgress(userId) : Promise.resolve([])), [userId]);
  const progress = useMemo(() => data ?? [], [data]);
  const byLesson = useMemo(() => new Map(progress.map((p) => [p.lessonId, p])), [progress]);

  const update = useCallback(async (lessonId: string, patch: ProgressPatch, opts?: ProgressOptions) => {
    if (!userId) return;
    try {
      await store.updateProgress(userId, lessonId, patch, opts);
    } catch (err) {
      console.error('progress_update_failed', err);
    }
  }, [userId]);

  /** `error`: progress could not be loaded — pages must not decide anything from the empty list. */
  return { progress, byLesson, loading: loading || !userId, error, update, reload };
}
