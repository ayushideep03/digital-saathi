import { describe, expect, it } from 'vitest';
import { activity } from './activity';
import type { LessonProgress } from '../data/types';

const rec = (lessonId: string, o: Partial<LessonProgress>): LessonProgress => ({
  userId: 'u', lessonId, completionStatus: 'in_progress', quizScore: null, practiced: false,
  practicalAssessmentStatus: 'not_assessed', updatedAt: '2026-11-20T10:00:00Z', ...o,
});

describe('learner activity', () => {
  it('counts a finished exercise without treating its lesson as started', () => {
    const a = activity([rec('m4-online-forms', { completionStatus: 'not_started', practiced: true, exerciseDoneAt: '2026-11-22T10:00:00Z', updatedAt: '2026-11-22T10:00:00Z' })]);
    expect(a.exercisesDone).toBe(1);
    expect(a.lessonsDone).toBe(0);
    expect(a.unfinished).toBeUndefined();
    expect(a.opened).toHaveLength(0);
  });

  it('older exercise-only records (practised, never opened) are not unfinished lessons', () => {
    const a = activity([rec('m4-online-forms', { practiced: true, updatedAt: '2026-11-22T10:00:00Z' })]);
    expect(a.unfinished).toBeUndefined();
    expect(a.exercisesDone).toBe(1);
  });

  it('continues the unfinished lesson opened most recently', () => {
    const a = activity([
      rec('m1-home-screen', { viewedAt: '2026-11-21T10:00:00Z' }),
      rec('m2-messages', { viewedAt: '2026-11-23T09:00:00Z' }),
      rec('m1-text-size', { completionStatus: 'completed', viewedAt: '2026-11-23T10:00:00Z' }),
    ]);
    expect(a.unfinished?.id).toBe('m2-messages');
    expect(a.opened[0].lesson.id).toBe('m1-text-size');
    expect(a.lessonsDone).toBe(1);
    expect(a.lessonsOpenCount).toBe(2);
  });
});
