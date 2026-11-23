/**
 * Home: a short, personal overview — greeting, the unfinished lesson to
 * continue, real progress (lessons and practice exercises counted separately),
 * two or three suggestions based on what the learner has done, today's safety
 * tip and the lesson opened last. Main sections are in the bottom navigation.
 */
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Hand, History, Lightbulb, MessageSquareWarning, RotateCcw, Route as RouteIcon, Sparkles, type LucideIcon } from 'lucide-react';
import { usePlan } from '@/pages/PathPage';
import { useLang } from '@/context/LanguageContext';
import { useProgress } from '@/hooks/useProgress';
import { getLesson } from '@/content';
import { practiceSims, simForLesson } from '@/content/practice';
import { fillLabels } from '@/content/practiceText';
import { safetyTips } from '@/content/tips';
import { activity, exerciseDone } from '@/services/learning/activity';
import { IconTile } from '@/components/illustrations/StepIllustration';
import { SeniorWithPhone } from '@/components/illustrations/Scenes';
import { ListenButton } from '@/components/voice/ListenButton';
import { Button } from '@/components/ui/button';
import { ProgressBar } from '@/components/ui/misc';

function dayOfYear() {
  const now = new Date();
  return Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000);
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return <h2 id={id} className="mb-3 text-[1.25rem] font-bold">{children}</h2>;
}

export default function HomePage() {
  const { m, f, tl, lang } = useLang();
  const { progress, byLesson } = useProgress();
  const { data: plan } = usePlan();
  const a = activity(progress);
  const isNew = progress.length === 0;

  // 1. Greeting by time of day.
  const hour = new Date().getHours();
  const hello = hour < 12 ? m.home.greetMorning : hour < 17 ? m.home.greetAfternoon : m.home.greetEvening;

  // 2. Continue: the unfinished lesson opened most recently (nothing else).
  const cont = a.unfinished;

  // 6. Recently viewed: the last lesson opened, unless it is the one above.
  const lastViewed = a.opened.find((x) => x.lesson.id !== cont?.id);

  // 4. Two or three suggestions based on what the learner has done.
  const actions: { key: string; to: string; icon: LucideIcon; text: string }[] = [];
  const focus = cont ?? a.opened[0]?.lesson;
  const focusSim = focus ? simForLesson(focus.id) : undefined;
  const nextSim = focusSim && !exerciseDone(byLesson.get(focusSim.lessonId))
    ? focusSim
    : practiceSims.find((s) => !exerciseDone(byLesson.get(s.lessonId)));
  if (nextSim) {
    const title = fillLabels(tl(nextSim.title), lang);
    actions.push({ key: 'practice', to: `/practice/${nextSim.id}`, icon: Hand, text: f(nextSim === focusSim ? m.home.actPractiseThis : m.home.actPractise, { title }) });
  }
  if (!plan) {
    actions.push({ key: 'plan', to: '/path/start', icon: RouteIcon, text: m.home.actPlanStart });
  } else {
    const next = plan.lessonIds.map((id) => getLesson(id)).find((l) => l && l.id !== cont?.id && byLesson.get(l.id)?.completionStatus !== 'completed');
    if (next) actions.push({ key: 'plan', to: `/lesson/${next.id}`, icon: RouteIcon, text: f(m.home.actPlanNext, { title: tl(next.title) }) });
  }
  const weakQuiz = progress.find((p) => p.completionStatus === 'completed' && p.quizScore !== null && p.quizScore < 70 && getLesson(p.lessonId));
  if (weakQuiz) {
    actions.push({ key: 'quiz', to: `/lesson/${weakQuiz.lessonId}`, icon: RotateCcw, text: f(m.home.actRetryQuiz, { title: tl(getLesson(weakQuiz.lessonId)!.title) }) });
  } else {
    actions.push({ key: 'check', to: '/safe/check', icon: MessageSquareWarning, text: m.home.actCheckMsg });
  }

  const tip = safetyTips[dayOfYear() % safetyTips.length];

  return (
    <div className="space-y-7">
      {/* 1. Welcome: greeting with a small illustration */}
      <section className="flex items-center gap-4">
        <SeniorWithPhone className="w-20 shrink-0 sm:w-28" />
        <div className="min-w-0">
          <p className="text-[1.0625rem] font-semibold text-teal">{hello}</p>
          <h1 className="text-[1.5rem] font-extrabold leading-tight sm:text-[1.875rem]">{isNew ? m.home.greeting : m.home.welcomeBack}</h1>
        </div>
      </section>

      {/* 2. Continue learning: the last unfinished lesson */}
      <section aria-labelledby="continue-title">
        <H2 id="continue-title">{m.home.continueTitle}</H2>
        {cont ? (
          <Link to={`/lesson/${cont.id}`} className="group flex items-center gap-3 rounded-lg border-2 border-teal bg-white p-3 hover:bg-teal-50 sm:p-4">
            <IconTile name={cont.illustration} />
            <span className="min-w-0 flex-1">
              <span className="block text-[1.125rem] font-bold leading-snug text-navy group-hover:underline">{tl(cont.title)}</span>
              <span className="block text-[0.9375rem] text-muted">{m.modules[cont.moduleId].name} · {f(m.common.minutes, { n: cont.durationMin })}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-teal px-3 py-2 font-bold text-white">
              {m.learn.continue} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
            </span>
          </Link>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-sand-300 bg-white p-3 sm:p-4">
            <p className="text-muted">{m.home.noUnfinished}</p>
            <Button asChild variant="secondary" size="sm"><Link to="/learn"><BookOpen className="size-4" aria-hidden /> {m.nav.learn}</Link></Button>
          </div>
        )}
      </section>

      {/* 3. Learning progress: lessons and practice exercises, clearly separate */}
      <section aria-labelledby="progress-title">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id="progress-title" className="text-[1.25rem] font-bold">{m.home.progressTitle}</h2>
          <Link to="/progress" className="inline-flex min-h-11 items-center gap-1 font-semibold text-teal underline-offset-4 hover:underline">
            {m.home.progressCta} <ChevronRight className="size-5 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-line bg-white p-3 sm:p-4">
            <p className="flex items-center gap-2 font-bold text-navy"><BookOpen className="size-5 text-teal" aria-hidden /> {m.home.lessonsLabel}</p>
            <p className="mt-1 text-[1rem] font-semibold sm:text-[1.0625rem]">{f(m.home.lessonsDoneOf, { done: a.lessonsDone, total: a.lessonsTotal })}</p>
            <div className="mt-2"><ProgressBar value={(a.lessonsDone / a.lessonsTotal) * 100} label={f(m.home.lessonsDoneOf, { done: a.lessonsDone, total: a.lessonsTotal })} /></div>
            <p className="mt-2 text-[0.8125rem] leading-snug text-muted sm:text-[0.875rem]">{m.home.lessonsHelp}{a.lessonsOpenCount > 0 && <> · {f(m.home.lessonsOpenN, { n: a.lessonsOpenCount })}</>}</p>
          </div>
          <div className="rounded-lg border border-line bg-white p-3 sm:p-4">
            <p className="flex items-center gap-2 font-bold text-navy"><Hand className="size-5 text-teal" aria-hidden /> {m.home.exercisesLabel}</p>
            <p className="mt-1 text-[1rem] font-semibold sm:text-[1.0625rem]">{f(m.home.exercisesDoneOf, { done: a.exercisesDone, total: a.exercisesTotal })}</p>
            <div className="mt-2"><ProgressBar value={(a.exercisesDone / a.exercisesTotal) * 100} label={f(m.home.exercisesDoneOf, { done: a.exercisesDone, total: a.exercisesTotal })} /></div>
            <p className="mt-2 text-[0.8125rem] leading-snug text-muted sm:text-[0.875rem]">{m.home.exercisesHelp}</p>
          </div>
        </div>
      </section>

      {/* 4. Personalised suggestions */}
      <section aria-labelledby="foryou-title">
        <H2 id="foryou-title"><span className="inline-flex items-center gap-2"><Sparkles className="size-5 text-teal" aria-hidden /> {m.home.forYouTitle}</span></H2>
        <ul className="divide-y divide-line rounded-lg border border-line bg-white">
          {actions.slice(0, 3).map((x) => (
            <li key={x.key}>
              <Link to={x.to} className="group flex min-h-14 items-center gap-3 px-3 py-2.5 hover:bg-softblue sm:px-4">
                <x.icon className="size-5 shrink-0 text-teal" aria-hidden />
                <span className="flex-1 font-semibold text-navy group-hover:underline">{x.text}</span>
                <ChevronRight className="size-5 shrink-0 text-muted rtl:-scale-x-100" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Daily safety tip */}
      <section aria-labelledby="tip-title" className="rounded-lg bg-teal-50 p-3 sm:p-4">
        <p className="flex items-center gap-2 text-[0.9375rem] font-bold text-teal-700"><Lightbulb className="size-5" aria-hidden /> <span id="tip-title">{m.home.tipTitle}</span></p>
        <p className="mt-1.5 text-[1.125rem] font-semibold leading-relaxed text-navy">{tl(tip.text)}</p>
        <div className="mt-2"><ListenButton id={`tip-${tip.id}`} text={tl(tip.text)} /></div>
      </section>

      {/* 6. Recently viewed */}
      {lastViewed && (
        <section aria-labelledby="recent-title">
          <H2 id="recent-title">{m.home.recentTitle}</H2>
          <Link to={`/lesson/${lastViewed.lesson.id}`} className="group flex items-center gap-3 rounded-lg border border-line bg-white p-3 hover:bg-softblue sm:px-4">
            <History className="size-5 shrink-0 text-muted" aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block font-bold text-navy group-hover:underline">{tl(lastViewed.lesson.title)}</span>
              <span className="block text-[0.9375rem] text-muted">
                {m.modules[lastViewed.lesson.moduleId].name} · {lastViewed.progress.completionStatus === 'completed' ? m.home.statusDone : m.home.statusInProgress}
              </span>
            </span>
            <ChevronRight className="size-5 shrink-0 text-muted rtl:-scale-x-100" aria-hidden />
          </Link>
        </section>
      )}
    </div>
  );
}
