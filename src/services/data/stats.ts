import type { AdminStats, Feedback, HelpRequest, LessonProgress, RequestStatus, Volunteer, Workshop } from './types';

export interface StatsInput {
  learnerIds: string[];
  volunteers: Volunteer[];
  sessions: { userId: string; createdAt: string; lessonId?: string }[];
  progress: LessonProgress[];
  requests: HelpRequest[];
  workshops: Workshop[];
  feedback?: Feedback[];
}

/** Aggregate, anonymised programme metrics. Never returns personal data. */
export function computeStats(d: StatsInput, opts: { sinceDays: number | null; category: string }): AdminStats {
  const since = opts.sinceDays ? Date.now() - opts.sinceDays * 86_400_000 : 0;
  const inRange = (iso?: string) => !!iso && new Date(iso).getTime() >= since;
  const catOk = (c: string) => opts.category === 'all' || c === opts.category;
  const lessonCat = (lessonId: string) => lessonId.split('-')[0];
  const moduleFor: Record<string, string> = { m1: 'smartphone', m2: 'whatsapp', m3: 'payments', m4: 'government', m5: 'safety', m6: 'everyday' };

  const requests = d.requests.filter((r) => inRange(r.createdAt) && catOk(r.category));
  const completed = d.progress.filter((p) => p.completionStatus === 'completed' && inRange(p.completedAt ?? p.updatedAt) && catOk(moduleFor[lessonCat(p.lessonId)] ?? 'other'));
  const workshops = d.workshops.filter((w) => inRange(w.date) && new Date(w.date).getTime() <= Date.now());
  const sessions = (d.sessions as { userId: string; createdAt: string; lessonId?: string }[])
    .filter((s) => inRange(s.createdAt) && (!s.lessonId || catOk(moduleFor[lessonCat(s.lessonId)] ?? 'other')));
  // Learners = people who actually used the app (opened a lesson, completed one or asked for help).
  const activeLearners = new Set([...sessions.map((s) => s.userId), ...completed.map((p) => p.userId), ...requests.map((r) => r.userId)]);

  const byStatus: Record<RequestStatus, number> = { pending: 0, assigned: 0, in_progress: 0, resolved: 0 };
  const byCategory: Record<string, number> = {};
  for (const r of requests) {
    byStatus[r.status] += 1;
    byCategory[r.category] = (byCategory[r.category] ?? 0) + 1;
  }

  const scored = workshops.filter((w) => w.preScoreAvg != null && w.postScoreAvg != null);
  const avgImprovement = scored.length
    ? Math.round(scored.reduce((s, w) => s + ((w.postScoreAvg ?? 0) - (w.preScoreAvg ?? 0)), 0) / scored.length)
    : null;

  return {
    learners: activeLearners.size,
    volunteers: d.volunteers.length,
    sessions: sessions.length,
    lessonsCompleted: completed.length,
    requests: requests.length,
    resolved: byStatus.resolved,
    attendance: workshops.reduce((s, w) => s + w.attendanceCount, 0),
    avgImprovement,
    byCategory,
    byStatus,
  };
}
