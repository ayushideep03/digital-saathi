import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ExternalLink, Smartphone, Lightbulb } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useProgress } from '@/hooks/useProgress';
import { getLesson, nextLessonAfter } from '@/content';
import { simForLesson } from '@/content/practice';
import { store } from '@/services/data';
import { PhoneIllustration } from '@/components/illustrations/StepIllustration';
import { OrderPractice } from '@/components/learning/OrderPractice';
import { Quiz } from '@/components/learning/Quiz';
import { ListenButton } from '@/components/voice/ListenButton';
import { Button } from '@/components/ui/button';
import { Badge, Notice, SectionTitle } from '@/components/ui/misc';
import NotFoundPage from './NotFoundPage';

export default function LessonPage() {
  const { lessonId } = useParams();
  const { m, f, tl } = useLang();
  const { userId } = useAuth();
  const { byLesson, update, loading, error: progressError } = useProgress();
  const lesson = lessonId ? getLesson(lessonId) : undefined;
  const [orderSolved, setOrderSolved] = useState(false);
  const logged = useRef<string | null>(null);

  const p = lesson ? byLesson.get(lesson.id) : undefined;

  // Record a learning session and mark the lesson as started.
  useEffect(() => {
    if (!lesson || !userId || loading || progressError || logged.current === lesson.id) return;
    logged.current = lesson.id;
    store.logSession(userId, lesson.id).catch(() => {});
    // Remember when it was opened (for "Continue learning" and "Recently viewed").
    const viewedAt = new Date().toISOString();
    // The store decides the status: a finished lesson is never set back to "in progress".
    update(lesson.id, { viewedAt }, { onCreate: { completionStatus: 'in_progress' }, startLesson: true });
    setOrderSolved(false);
  }, [lesson, userId, loading, progressError, update]);

  if (!lesson) return <NotFoundPage />;
  const next = nextLessonAfter(lesson.id);
  const completed = p?.completionStatus === 'completed';

  const fullText = [tl(lesson.title), tl(lesson.intro), ...lesson.steps.map((s, i) => `${m.lesson.stepOf.replace('{n}', String(i + 1)).replace('{total}', String(lesson.steps.length))}. ${tl(s.text)}`)].join('\n');

  const onQuizFinished = async (score: number, total: number) => {
    if (!userId) return;
    const pct = Math.round((score / total) * 100);
    await store.addQuizResult({ userId, lessonId: lesson.id, score, total, createdAt: new Date().toISOString() }).catch((e) => console.error(e));
    await update(lesson.id, { quizScore: Math.max(pct, p?.quizScore ?? 0) });
  };

  return (
    <article>
      <Link to={`/learn/${lesson.moduleId}`} className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-teal">
        <ArrowLeft className="size-5 rtl:-scale-x-100" aria-hidden /> {m.modules[lesson.moduleId].name}
      </Link>

      <header className="grid items-center gap-6 border-b border-line pb-8 md:grid-cols-[1fr_200px]">
        <div>
          <p className="eyebrow mb-2">{m.modules[lesson.moduleId].name}</p>
          <h1 className="text-[1.875rem] font-extrabold sm:text-[2.125rem]">{tl(lesson.title)}</h1>
          <p className="mt-3 text-[1.1875rem] text-muted">{tl(lesson.intro)}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge tone={lesson.difficulty === 'beginner' ? 'teal' : 'info'}>{m.common[lesson.difficulty]}</Badge>
            <Badge><Clock className="size-4" aria-hidden /> {f(m.common.minutes, { n: lesson.durationMin })}</Badge>
            <Badge tone={completed ? 'success' : 'neutral'}>{m.lesson.status[completed ? 'completed' : p ? 'inProgress' : 'notStarted']}</Badge>
            <Badge tone="success">{m.common.worksOffline}</Badge>
          </div>
          <div className="mt-5"><ListenButton id={`lesson-${lesson.id}`} text={fullText} label={m.lesson.listenAll} size="md" variant="teal" /></div>
        </div>
        <PhoneIllustration name={lesson.illustration} className="mx-auto h-56 w-full max-w-[200px]" />
      </header>

      {/* Steps */}
      <section aria-labelledby="steps-title" className="mt-10">
        <SectionTitle id="steps-title">{m.lesson.stepsTitle}</SectionTitle>
        <ol className="space-y-4">
          {lesson.steps.map((s, i) => (
            <li key={i} className="grid grid-cols-[auto_1fr] gap-4 rounded-lg border border-line bg-white p-4 sm:grid-cols-[auto_1fr_auto] sm:p-5">
              <span aria-hidden className="flex size-11 items-center justify-center rounded-full bg-navy text-[1.25rem] font-bold text-white">{i + 1}</span>
              <div className="min-w-0">
                <p className="sr-only">{f(m.lesson.stepOf, { n: i + 1, total: lesson.steps.length })}</p>
                <p className="pt-1.5 text-[1.1875rem] font-semibold text-ink">{tl(s.text)}</p>
                {s.tip && (
                  <p className="mt-2 flex gap-2 text-base text-[#6b4510]">
                    <Lightbulb className="mt-0.5 size-5 shrink-0 text-amber" aria-hidden />
                    <span><span className="font-bold">{m.lesson.tip}: </span>{tl(s.tip)}</span>
                  </p>
                )}
                <div className="mt-3"><ListenButton id={`step-${lesson.id}-${i}`} text={tl(s.text) + (s.tip ? '. ' + tl(s.tip) : '')} variant="ghost" /></div>
              </div>
              {s.illustration && <PhoneIllustration name={s.illustration} className="col-span-2 mx-auto h-36 w-28 sm:col-span-1" />}
            </li>
          ))}
        </ol>
        {lesson.source && (
          <p className="mt-4 text-base text-muted">
            {m.lesson.source}:{' '}
            <a href={lesson.source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-teal underline underline-offset-4">
              {lesson.source.label} <ExternalLink className="size-4" aria-hidden />
            </a>
          </p>
        )}
      </section>

      {/* Practice */}
      <section aria-labelledby="practice-title" className="mt-12">
        <SectionTitle id="practice-title">{m.lesson.practiceTitle}</SectionTitle>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-line bg-white p-5">
            {simForLesson(lesson.id) && (
              <Link to={`/practice/${simForLesson(lesson.id)!.id}`} className="mb-5 flex items-center gap-3 rounded-md bg-navy p-4 font-bold text-white hover:bg-navy-700">
                <Smartphone className="size-6 shrink-0" aria-hidden /> {m.practice.tryInLesson}
              </Link>
            )}
            <h3 className="mb-1 text-[1.1875rem] font-bold">{m.lesson.orderTitle}</h3>
            <OrderPractice key={lesson.id} steps={lesson.steps} onSolved={() => setOrderSolved(true)} />
          </div>
          <div className="rounded-lg bg-teal-50 p-5">
            <h3 className="flex items-center gap-2 text-[1.1875rem] font-bold"><Smartphone className="size-5 text-teal" aria-hidden /> {m.lesson.tryOnPhone}</h3>
            <p className="mt-2 text-[1.125rem]">{tl(lesson.practice)}</p>
            {p?.practiced ? (
              <p className="mt-4 inline-flex items-center gap-2 font-bold text-success"><CheckCircle2 className="size-5" aria-hidden /> {m.lesson.practiced}</p>
            ) : (
              <Button type="button" variant="secondary" className="mt-4" onClick={() => update(lesson.id, { practiced: true })}>{m.lesson.markPracticed}</Button>
            )}
          </div>
        </div>
        {orderSolved && <span className="sr-only" role="status">{m.lesson.orderCorrect}</span>}
      </section>

      {/* Quiz */}
      <section aria-labelledby="quiz-title" className="mt-12">
        <SectionTitle id="quiz-title">{m.lesson.quizTitle}</SectionTitle>
        <Quiz key={lesson.id} idPrefix={lesson.id} questions={lesson.quiz} onFinished={onQuizFinished} />
      </section>

      {/* Completion */}
      <section className="mt-12 rounded-lg border border-line bg-white p-6" aria-live="polite">
        {completed ? (
          <Notice tone="success" title={m.lesson.completed} />
        ) : (
          <Button type="button" size="lg" variant="primary" onClick={() => update(lesson.id, { completionStatus: 'completed', completedAt: new Date().toISOString() })}>
            <CheckCircle2 className="size-5" aria-hidden /> {m.lesson.markComplete}
          </Button>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          {next && (
            <Button asChild variant={completed ? 'primary' : 'secondary'}>
              <Link to={`/lesson/${next.id}`}>{m.lesson.nextLesson}: {tl(next.title)} <ArrowRight className="size-5 rtl:-scale-x-100" aria-hidden /></Link>
            </Button>
          )}
          <Button asChild variant="ghost"><Link to={`/learn/${lesson.moduleId}`}>{m.lesson.backToModule}</Link></Button>
        </div>
      </section>
    </article>
  );
}
