import { Link } from 'react-router-dom';
import { BadgeCheck, BookOpenCheck, Circle, Hand, Trophy, CheckCircle2 } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useProgress } from '@/hooks/useProgress';
import { useData } from '@/hooks/useData';
import { store } from '@/services/data';
import type { LessonProgress } from '@/services/data/types';
import { MODULE_ORDER, SKILLS, allLessons, getLesson, lessonForSkill, lessonsByModule } from '@/content';
import type { SkillId } from '@/types/content';
import { Badge, PageHeader, ProgressBar, SectionTitle } from '@/components/ui/misc';
import { IndependenceCard } from '@/components/learning/IndependenceCard';
import { formatDate } from '@/lib/utils';

export type SkillLevel = 'notStarted' | 'learned' | 'practised' | 'demonstrated';

/**
 * A skill is "demonstrated" only when a volunteer recorded a practical
 * assessment. Completing or practising a lesson never upgrades it.
 */
export function skillLevel(skill: SkillId, byLesson: Map<string, LessonProgress>): SkillLevel {
  const ps = allLessons.filter((l) => l.skillId === skill).map((l) => byLesson.get(l.id)).filter(Boolean) as LessonProgress[];
  if (ps.some((p) => p.practicalAssessmentStatus === 'demonstrated')) return 'demonstrated';
  if (ps.some((p) => p.practiced && p.completionStatus === 'completed')) return 'practised';
  if (ps.some((p) => p.completionStatus === 'completed')) return 'learned';
  return 'notStarted';
}

const LEVEL_UI: Record<SkillLevel, { icon: typeof Circle; tone: 'neutral' | 'info' | 'teal' | 'success'; step: number }> = {
  notStarted: { icon: Circle, tone: 'neutral', step: 0 },
  learned: { icon: BookOpenCheck, tone: 'info', step: 1 },
  practised: { icon: Hand, tone: 'teal', step: 2 },
  demonstrated: { icon: BadgeCheck, tone: 'success', step: 3 },
};

function weekStart(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}

export default function ProgressPage() {
  const { m, f, tl, lang } = useLang();
  const { userId } = useAuth();
  const { progress, byLesson } = useProgress();
  const { data: quizzes } = useData(() => (userId ? store.getQuizResults(userId) : Promise.resolve([])), [userId]);

  const completed = progress.filter((p) => p.completionStatus === 'completed');
  const scored = progress.filter((p) => p.quizScore != null);
  const quizAvg = scored.length ? Math.round(scored.reduce((s, p) => s + (p.quizScore ?? 0), 0) / scored.length) : null;
  const levels = SKILLS.map((s) => ({ skill: s, level: skillLevel(s, byLesson) }));
  const shown = levels.filter((l) => l.level === 'demonstrated').length;

  // Lessons completed per week, last 8 weeks.
  const thisWeek = weekStart(new Date());
  const weeks = Array.from({ length: 8 }, (_, i) => {
    const start = new Date(thisWeek);
    start.setDate(start.getDate() - (7 - i) * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);
    const count = completed.filter((p) => { const t = new Date(p.completedAt ?? p.updatedAt).getTime(); return t >= start.getTime() && t < end.getTime(); }).length;
    return { start, count };
  });
  const maxWeek = Math.max(1, ...weeks.map((w) => w.count));

  const stats = [
    { icon: CheckCircle2, label: m.progress.lessonsDone, value: `${completed.length} / ${allLessons.length}` },
    { icon: Trophy, label: m.progress.quizAvg, value: quizAvg == null ? '—' : `${quizAvg}%` },
    { icon: BadgeCheck, label: m.progress.skillsShown, value: `${shown} / ${SKILLS.length}` },
  ];

  return (
    <div>
      <PageHeader title={m.progress.title} desc={m.progress.desc} />

      <div className="mb-6"><IndependenceCard byLesson={byLesson} /></div>

      <dl className="grid gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-line bg-white p-5">
            <dt className="flex items-center gap-2 text-base font-semibold text-muted"><s.icon className="size-5 text-teal" aria-hidden /> {s.label}</dt>
            <dd className="mt-2 text-[2rem] font-extrabold text-navy">{s.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="skills-title" className="mt-12">
        <SectionTitle id="skills-title">{m.progress.skillsTitle}</SectionTitle>
        <p className="mb-4 max-w-3xl rounded-md bg-softblue p-4 text-base text-navy">{m.progress.skillsNote}</p>
        <ul className="divide-y divide-line rounded-lg border border-line bg-white">
          {levels.map(({ skill, level }) => {
            const ui = LEVEL_UI[level];
            const lesson = lessonForSkill(skill);
            return (
              <li key={skill} className="grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:px-5">
                <div className="flex items-start gap-3">
                  <ui.icon className={`mt-0.5 size-6 shrink-0 ${level === 'demonstrated' ? 'text-success' : level === 'notStarted' ? 'text-sand-300' : 'text-teal'}`} aria-hidden />
                  <div>
                    <p className="font-bold text-navy">{m.progress.skills[skill]}</p>
                    {lesson && <Link to={`/lesson/${lesson.id}`} className="inline-flex min-h-11 items-center text-base font-semibold text-teal underline-offset-4 hover:underline">{tl(lesson.title)}</Link>}
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:justify-end">
                  <ol className="flex gap-1" aria-hidden>
                    {[1, 2, 3].map((n) => <li key={n} className={`h-2 w-8 rounded-full ${ui.step >= n ? (n === 3 ? 'bg-success' : 'bg-teal') : 'bg-sand'}`} />)}
                  </ol>
                  <Badge tone={ui.tone}>{m.progress.skillStatus[level]}</Badge>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="time-title">
          <SectionTitle id="time-title">{m.progress.overTime}</SectionTitle>
          {completed.length === 0 ? <p className="text-muted">{m.progress.noActivity}</p> : (
            <figure className="rounded-lg border border-line bg-white p-5">
              <div className="flex h-40 items-end gap-2" aria-hidden>
                {weeks.map((w) => (
                  <div key={w.start.toISOString()} className="flex flex-1 flex-col items-center justify-end gap-1">
                    <span className="text-[0.875rem] font-bold text-navy">{w.count || ''}</span>
                    <div className="w-full rounded-t-sm bg-teal" style={{ height: `${(w.count / maxWeek) * 100}%`, minHeight: w.count ? 6 : 2, opacity: w.count ? 1 : 0.25 }} />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex gap-2 text-center text-[0.75rem] text-muted" aria-hidden>
                {weeks.map((w) => <span key={w.start.toISOString()} className="flex-1">{w.start.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short' })}</span>)}
              </div>
              <table className="sr-only">
                <caption>{m.progress.overTime}</caption>
                <tbody>{weeks.map((w) => <tr key={w.start.toISOString()}><th>{f(m.progress.weekOf, { date: formatDate(w.start.toISOString(), lang) })}</th><td>{w.count}</td></tr>)}</tbody>
              </table>
            </figure>
          )}
        </section>

        <section aria-labelledby="module-title">
          <SectionTitle id="module-title">{m.progress.byModule}</SectionTitle>
          <ul className="space-y-4 rounded-lg border border-line bg-white p-5">
            {MODULE_ORDER.map((mod) => {
              const ls = lessonsByModule[mod];
              const done = ls.filter((l) => byLesson.get(l.id)?.completionStatus === 'completed').length;
              return (
                <li key={mod}>
                  <div className="mb-1 flex justify-between gap-2 text-base"><span className="font-semibold text-navy">{m.modules[mod].name}</span><span className="text-muted">{done}/{ls.length}</span></div>
                  <ProgressBar value={(done / ls.length) * 100} label={`${m.modules[mod].name}: ${done}/${ls.length}`} />
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section aria-labelledby="quiz-title" className="mt-12">
        <SectionTitle id="quiz-title">{m.progress.quizzesTitle}</SectionTitle>
        {!quizzes?.length ? <p className="text-muted">{m.progress.noQuizzes}</p> : (
          <ul className="divide-y divide-line rounded-lg border border-line bg-white">
            {quizzes.slice(0, 8).map((q) => {
              const l = getLesson(q.lessonId);
              return (
                <li key={q.resultId} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5">
                  <span>
                    <span className="block font-semibold text-navy">{l ? tl(l.title) : q.lessonId}</span>
                    <span className="block text-[0.9375rem] text-muted">{formatDate(q.createdAt, lang)}</span>
                  </span>
                  <Badge tone={q.score === q.total ? 'success' : 'info'}>{q.score} / {q.total}</Badge>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
