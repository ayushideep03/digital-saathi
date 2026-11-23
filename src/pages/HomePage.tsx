/**
 * Home: a calm overview. In order — welcome, continue learning, progress,
 * four quick shortcuts, today's safety tip and the lesson viewed last.
 * The assistant, all lesson categories, safety tools and the volunteer form
 * live in their own sections and are reached through Quick access.
 */
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, HandHeart, History, Lightbulb, Mic, ShieldCheck, TrendingUp, type LucideIcon } from 'lucide-react';
import { usePlan } from '@/pages/PathPage';
import { useLang } from '@/context/LanguageContext';
import { useProgress } from '@/hooks/useProgress';
import { allLessons, getLesson, lessonsByModule } from '@/content';
import { safetyTips } from '@/content/tips';
import { IconTile } from '@/components/illustrations/StepIllustration';
import { SeniorWithPhone } from '@/components/illustrations/Scenes';
import { ListenButton } from '@/components/voice/ListenButton';
import { Button } from '@/components/ui/button';
import { ProgressBar, SectionTitle } from '@/components/ui/misc';

function dayOfYear() {
  const now = new Date();
  return Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000);
}

type Lesson = NonNullable<ReturnType<typeof getLesson>>;

export default function HomePage() {
  const { m, f, tl } = useLang();
  const { progress, byLesson } = useProgress();
  const { data: plan } = usePlan();

  // Lessons the learner has opened, most recent first.
  const recent = [...progress]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map((p) => ({ lesson: getLesson(p.lessonId), status: p.completionStatus }))
    .filter((x): x is { lesson: Lesson; status: typeof x.status } => !!x.lesson);

  // 2. Continue learning: the unfinished lesson opened last; otherwise the next
  // lesson of the learning path; otherwise the very first lesson.
  const unfinished = recent.find((x) => x.status === 'in_progress')?.lesson;
  const pathNext = plan?.lessonIds.map((id) => getLesson(id)).find((l) => l && byLesson.get(l.id)?.completionStatus !== 'completed');
  const firstLesson = lessonsByModule.smartphone[0];
  const continueLesson = unfinished ?? pathNext ?? (recent.length === 0 ? firstLesson : undefined);

  // 3. Progress.
  const done = progress.filter((p) => p.completionStatus === 'completed' && getLesson(p.lessonId)).length;
  const practised = progress.filter((p) => p.practiced).length;

  // 6. Recently viewed: the last lesson opened, unless it is already shown above.
  const lastViewed = recent.find((x) => x.lesson.id !== continueLesson?.id);

  const tip = safetyTips[dayOfYear() % safetyTips.length];

  const quick: { to: string; icon: LucideIcon; title: string; desc: string }[] = [
    { to: '/learn', icon: BookOpen, title: m.nav.learn, desc: m.home.qLearnDesc },
    { to: '/ask', icon: Mic, title: m.nav.ask, desc: m.home.qAskDesc },
    { to: '/safe', icon: ShieldCheck, title: m.nav.safe, desc: m.home.qSafeDesc },
    { to: '/help', icon: HandHeart, title: m.nav.help, desc: m.home.qHelpDesc },
  ];

  return (
    <div className="space-y-12">
      {/* 1. Welcome */}
      <section className="grid items-center gap-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow mb-3">{m.common.tagline}</p>
          <h1 className="text-[1.875rem] font-extrabold sm:text-[2.25rem]">{m.home.greeting}</h1>
          <p className="mt-3 max-w-xl text-[1.1875rem] text-muted">{m.home.subtitle}</p>
        </div>
        <SeniorWithPhone className="mx-auto hidden w-full max-w-[260px] sm:block" />
      </section>

      {/* 2. Continue learning */}
      <section aria-labelledby="continue-title">
        <SectionTitle id="continue-title">{m.home.continueTitle}</SectionTitle>
        {continueLesson ? (
          <div className="flex flex-col gap-4 rounded-lg border-2 border-teal bg-white p-5 sm:flex-row sm:items-center sm:p-6">
            <IconTile name={continueLesson.illustration} />
            <div className="min-w-0 flex-1">
              <p className="text-[0.9375rem] font-semibold text-muted">
                {unfinished ? m.home.statusInProgress : pathNext ? m.path.homeNext : m.home.continueEmpty}
              </p>
              <p className="text-[1.375rem] font-bold text-navy">{tl(continueLesson.title)}</p>
              <p className="text-base text-muted">{m.modules[continueLesson.moduleId].name} · {f(m.common.minutes, { n: continueLesson.durationMin })}</p>
            </div>
            <Button asChild variant="teal" size="lg" className="shrink-0">
              <Link to={`/lesson/${continueLesson.id}`}>{unfinished ? m.learn.continue : m.learn.start} <ArrowRight className="size-5 rtl:-scale-x-100" aria-hidden /></Link>
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-lg border border-dashed border-sand-300 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted">{m.home.allCaughtUp}</p>
            <Button asChild variant="secondary"><Link to="/learn">{m.nav.learn} <ArrowRight className="size-5 rtl:-scale-x-100" aria-hidden /></Link></Button>
          </div>
        )}
      </section>

      {/* 3. Learning progress */}
      <section aria-labelledby="progress-title" className="rounded-lg border border-line bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="progress-title" className="flex items-center gap-2 text-[1.375rem] font-bold"><TrendingUp className="size-6 text-teal" aria-hidden /> {m.home.progressTitle}</h2>
          <Link to="/progress" className="inline-flex min-h-11 items-center gap-1 font-semibold text-teal underline-offset-4 hover:underline">
            {m.home.progressCta} <ChevronRight className="size-5 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
        <p className="mt-3 text-[1.125rem] font-semibold text-navy">{f(m.home.progressDone, { done, total: allLessons.length })}</p>
        <div className="mt-2 max-w-xl"><ProgressBar value={(done / allLessons.length) * 100} label={f(m.home.progressDone, { done, total: allLessons.length })} /></div>
        {practised > 0 && <p className="mt-3 flex items-center gap-2 text-base text-muted"><CheckCircle2 className="size-5 text-success" aria-hidden /> {f(m.home.progressPractised, { n: practised })}</p>}
      </section>

      {/* 4. Quick access */}
      <section aria-labelledby="quick-title">
        <SectionTitle id="quick-title">{m.home.quickTitle}</SectionTitle>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {quick.map((q) => (
            <li key={q.to}>
              <Link to={q.to} className="group flex h-full min-h-32 flex-col items-start gap-2 rounded-lg border border-line bg-white p-4 hover:border-navy/40 hover:bg-softblue sm:p-5">
                <span className="flex size-12 items-center justify-center rounded-full bg-teal-50 text-teal"><q.icon className="size-6" aria-hidden /></span>
                <span className="text-[1.125rem] font-bold text-navy group-hover:underline">{q.title}</span>
                <span className="text-[0.9375rem] text-muted">{q.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Daily safety tip */}
      <section aria-labelledby="tip-title" className="rounded-lg bg-teal-50 p-5 sm:p-6">
        <p className="eyebrow flex items-center gap-2"><Lightbulb className="size-5" aria-hidden /> <span id="tip-title">{m.home.tipTitle}</span></p>
        <p className="mt-3 text-[1.3125rem] font-semibold leading-relaxed text-navy">{tl(tip.text)}</p>
        <div className="mt-4"><ListenButton id={`tip-${tip.id}`} text={tl(tip.text)} /></div>
      </section>

      {/* 6. Recently viewed */}
      <section aria-labelledby="recent-title">
        <SectionTitle id="recent-title">{m.home.recentTitle}</SectionTitle>
        {lastViewed ? (
          <Link to={`/lesson/${lastViewed.lesson.id}`} className="group flex min-h-20 items-center gap-4 rounded-lg border border-line bg-white px-4 py-3 hover:bg-softblue sm:px-5">
            <History className="size-6 shrink-0 text-muted" aria-hidden />
            <IconTile name={lastViewed.lesson.illustration} />
            <span className="min-w-0 flex-1">
              <span className="block font-bold text-navy group-hover:underline">{tl(lastViewed.lesson.title)}</span>
              <span className="block text-base text-muted">
                {m.modules[lastViewed.lesson.moduleId].name} · {lastViewed.status === 'completed' ? m.home.statusDone : m.home.statusInProgress}
              </span>
            </span>
            <span className="hidden font-semibold text-teal sm:inline">{m.home.openAgain}</span>
            <ChevronRight className="size-5 text-muted rtl:-scale-x-100" aria-hidden />
          </Link>
        ) : (
          <p className="rounded-lg border border-dashed border-sand-300 bg-white p-5 text-muted">{m.home.recentEmpty}</p>
        )}
      </section>
    </div>
  );
}
