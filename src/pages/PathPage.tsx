import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, ClipboardCheck, Loader2, Sparkles, TrendingUp, Route as RouteIcon, Star } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useProgress } from '@/hooks/useProgress';
import { useData } from '@/hooks/useData';
import { store } from '@/services/data';
import { assessmentQuestions, goalOptions, selfOptions, type SelfRating } from '@/content/assessment';
import { allLessons, getLesson } from '@/content';
import { createPlan } from '@/services/learning/pathClient';
import { buildRulePath, type ReasonCode } from '@/services/learning/path';
import type { ModuleId } from '@/types/content';
import { IndependenceCard } from '@/components/learning/IndependenceCard';
import { IconTile } from '@/components/illustrations/StepIllustration';
import { ListenButton } from '@/components/voice/ListenButton';
import { Button } from '@/components/ui/button';
import { Badge, Notice, PageHeader, ProgressBar, SectionTitle } from '@/components/ui/misc';
import { cn } from '@/lib/utils';

const REASON_CODES: ReasonCode[] = ['safetyGap', 'notYet', 'withHelp', 'goal', 'refresh'];

/** Loads the current learner's plan. */
export function usePlan() {
  const { userId } = useAuth();
  return useData(() => (userId ? store.getLearningPlan(userId) : Promise.resolve(null)), [userId]);
}

/* ---------------- Check-up wizard ---------------- */
export function PathStartPage() {
  const { m, f, tl, lang } = useLang();
  const { userId } = useAuth();
  const navigate = useNavigate();
  const { data: previous } = usePlan();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [goals, setGoals] = useState<ModuleId[]>([]);
  const [making, setMaking] = useState(false);
  const [error, setError] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const total = assessmentQuestions.length + 1; // + goals page
  const onGoals = index === assessmentQuestions.length;
  const q = assessmentQuestions[index];
  const answered = onGoals ? true : q && answers[q.id] !== undefined;

  useEffect(() => { headingRef.current?.focus({ preventScroll: true }); }, [index]);

  const finish = async () => {
    if (!userId) return;
    setMaking(true);
    setError(false);
    try {
      const plan = await createPlan(answers, goals, lang, previous ?? null);
      await store.saveLearningPlan(userId, plan);
      navigate('/path');
    } catch (e) {
      console.error(e);
      setError(true);
      setMaking(false);
    }
  };

  if (making) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center" role="status">
        <Loader2 className="size-12 animate-spin text-teal" aria-hidden />
        <p className="text-[1.375rem] font-bold text-navy">{m.path.making}</p>
      </div>
    );
  }

  const questionText = onGoals ? m.path.partGoals : tl(q.question);
  const part = onGoals ? m.path.partGoals : q.kind === 'self' ? m.path.partSelf : m.path.partKnow;

  return (
    <div className="max-w-2xl">
      <Link to="/path" className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-teal"><ArrowLeft className="size-5 rtl:-scale-x-100" aria-hidden /> {m.path.title}</Link>
      <PageHeader eyebrow={m.path.checkupTitle} title={part} desc={index === 0 ? m.path.checkupIntro : undefined} />
      <div className="mb-5 flex items-center gap-4">
        <span className="shrink-0 font-semibold text-muted">{f(m.path.questionOf, { n: index + 1, total })}</span>
        <ProgressBar value={(index / total) * 100} label={f(m.path.questionOf, { n: index + 1, total })} />
      </div>

      <fieldset className="rounded-lg border border-line bg-white p-5 sm:p-6">
        <legend className="sr-only">{questionText}</legend>
        <h2 ref={headingRef} tabIndex={-1} className="text-[1.375rem] font-bold leading-snug focus:outline-none">{questionText}</h2>
        {onGoals && <p className="mt-1 text-muted">{m.path.goalsHelp}</p>}
        <div className="mt-3"><ListenButton id={`checkup-${index}`} text={onGoals ? questionText : [questionText, ...(q.kind === 'knowledge' ? q.options.map(tl) : (['yes', 'help', 'no'] as SelfRating[]).map((r) => tl(selfOptions[r])))].join('. ')} variant="ghost" /></div>

        <div className="mt-4 grid gap-2">
          {onGoals ? goalOptions.map((g) => {
            const on = goals.includes(g.id);
            return (
              <label key={g.id} className={cn('flex min-h-14 cursor-pointer items-center gap-3 rounded-md border px-4 py-3', on ? 'border-teal bg-teal-50 ring-1 ring-teal' : 'border-sand-300 hover:border-navy/40')}>
                <input type="checkbox" checked={on} onChange={() => setGoals((gs) => (on ? gs.filter((x) => x !== g.id) : [...gs, g.id]))} className="size-5 accent-teal" />
                <span className="font-semibold">{tl(g.label)}</span>
              </label>
            );
          }) : q.kind === 'self' ? (['yes', 'help', 'no'] as SelfRating[]).map((r) => (
            <label key={r} className={cn('flex min-h-14 cursor-pointer items-center gap-3 rounded-md border px-4 py-3', answers[q.id] === r ? 'border-teal bg-teal-50 ring-1 ring-teal' : 'border-sand-300 hover:border-navy/40')}>
              <input type="radio" name={q.id} checked={answers[q.id] === r} onChange={() => setAnswers((a) => ({ ...a, [q.id]: r }))} className="size-5 accent-teal" />
              <span className="font-semibold">{tl(selfOptions[r])}</span>
            </label>
          )) : q.options.map((o, i) => (
            <label key={i} className={cn('flex min-h-14 cursor-pointer items-center gap-3 rounded-md border px-4 py-3', answers[q.id] === i ? 'border-teal bg-teal-50 ring-1 ring-teal' : 'border-sand-300 hover:border-navy/40')}>
              <input type="radio" name={q.id} checked={answers[q.id] === i} onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))} className="size-5 accent-teal" />
              <span className="font-semibold">{tl(o)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {error && <Notice tone="danger" className="mt-4" role="alert">{m.common.errorGeneric}</Notice>}
      <div className="mt-5 flex justify-between gap-3">
        <Button variant="ghost" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}><ArrowLeft className="size-5 rtl:-scale-x-100" aria-hidden /> {m.path.back}</Button>
        {onGoals ? (
          <Button size="lg" onClick={finish}><ClipboardCheck className="size-5" aria-hidden /> {m.path.finish}</Button>
        ) : (
          <Button size="lg" disabled={!answered} onClick={() => setIndex((i) => i + 1)}>{m.path.next} <ArrowRight className="size-5 rtl:-scale-x-100" aria-hidden /></Button>
        )}
      </div>
    </div>
  );
}

/* ---------------- Learning path ---------------- */
export default function PathPage() {
  const { m, f, tl, lang } = useLang();
  const { data: plan, loading } = usePlan();
  const { byLesson } = useProgress();

  if (loading) return <div className="h-40 animate-pulse rounded-lg bg-sand/60" aria-hidden />;
  if (!plan) return <PathIntro />;

  const items = plan.lessonIds.map((id) => getLesson(id)).filter((l): l is NonNullable<typeof l> => !!l);
  const next = items.find((l) => byLesson.get(l.id)?.completionStatus !== 'completed');
  const done = items.filter((l) => byLesson.get(l.id)?.completionStatus === 'completed').length;
  const first = plan.history[0]?.score ?? plan.baselineScore;
  const latest = plan.history[plan.history.length - 1]?.score ?? first;
  const rules = buildRulePath(plan.answers, plan.goals, allLessons.map((l) => l.id));
  const strengths = rules.strengths;
  // AI-written reasons and summary are in the language the plan was made in.
  // In another language, show the app's own (translated) reason instead.
  const sameLang = plan.lang === lang;
  const reasonText = (id: string) => {
    const r = plan.reasons[id];
    if (r && REASON_CODES.includes(r as ReasonCode)) return m.path.reasons[r as ReasonCode];
    if (r && sameLang) return r;
    const code = rules.reasons[id];
    return code ? m.path.reasons[code] : '';
  };
  const message = sameLang ? plan.message : '';

  return (
    <div>
      <PageHeader title={m.path.title} desc={m.path.desc} />

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          {message && (
            <section className="rounded-lg bg-teal-50 p-5">
              <p className="text-[1.1875rem] leading-relaxed text-navy" lang={plan.lang === 'ur' ? 'ur' : undefined}>{message}</p>
              <div className="mt-3"><ListenButton id="plan-message" text={message} lang={plan.lang} /></div>
            </section>
          )}
          <p className="flex items-center gap-2 text-[0.9375rem] text-muted">
            {plan.source === 'ai' ? <Sparkles className="size-4 text-teal" aria-hidden /> : <RouteIcon className="size-4" aria-hidden />}
            {plan.source === 'ai' ? m.path.madeByAi : m.path.madeByRules}
          </p>

          {next ? (
            <Link to={`/lesson/${next.id}`} className="group flex items-center gap-4 rounded-lg bg-navy p-5 text-white hover:bg-navy-700">
              <IconTile name={next.illustration} size="lg" className="bg-white/10 text-white" />
              <span className="flex-1">
                <span className="block text-[0.9375rem] font-semibold text-white/75">{m.path.nextUp}</span>
                <span className="block text-[1.25rem] font-bold">{tl(next.title)}</span>
              </span>
              <span className="hidden font-bold sm:inline">{m.path.startLesson}</span>
              <ArrowRight className="size-6 rtl:-scale-x-100" aria-hidden />
            </Link>
          ) : (
            <Notice tone="success" title={m.path.allDone} />
          )}

          <section aria-labelledby="path-list">
            <SectionTitle id="path-list">{f(m.learn.completedCount, { done, total: items.length })}</SectionTitle>
            <ol className="space-y-2">
              {items.map((l, i) => {
                const complete = byLesson.get(l.id)?.completionStatus === 'completed';
                return (
                  <li key={l.id}>
                    <Link to={`/lesson/${l.id}`} className={cn('flex items-start gap-3 rounded-lg border bg-white p-4 hover:border-navy/40', l.id === next?.id ? 'border-teal ring-1 ring-teal' : 'border-line')}>
                      <span className="mt-0.5">{complete ? <CheckCircle2 className="size-6 text-success" aria-label={m.path.done} /> : <Circle className="size-6 text-sand-300" aria-hidden />}</span>
                      <span className="flex-1">
                        <span className="text-[0.875rem] font-bold text-muted">{i + 1}. {m.modules[l.moduleId].name}</span>
                        <span className={cn('block text-[1.0625rem] font-bold', complete ? 'text-muted line-through decoration-1' : 'text-navy')}>{tl(l.title)}</span>
                        {reasonText(l.id) && <span className="mt-1 block text-[0.9375rem] text-muted">{reasonText(l.id)}</span>}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>

        <div className="space-y-6">
          <IndependenceCard byLesson={byLesson} compact />
          <section className="rounded-lg border border-line bg-white p-5" aria-labelledby="scores">
            <h2 id="scores" className="sr-only">{m.path.yourScore}</h2>
            <dl className="grid grid-cols-2 gap-3">
              <div><dt className="text-[0.9375rem] font-semibold text-muted">{m.path.yourScore}</dt><dd className="text-[1.75rem] font-extrabold text-navy">{first}%</dd></div>
              <div><dt className="text-[0.9375rem] font-semibold text-muted">{m.path.latestScore}</dt><dd className="text-[1.75rem] font-extrabold text-navy">{latest}%</dd></div>
            </dl>
            {latest > first && <p className="mt-2 flex items-center gap-2 font-semibold text-success"><TrendingUp className="size-5" aria-hidden /> {f(m.path.improved, { n: latest - first })}</p>}
            {strengths.length > 0 && (
              <div className="mt-4">
                <p className="text-[0.9375rem] font-semibold text-muted">{m.path.strengths}</p>
                <div className="mt-1 flex flex-wrap gap-2">{strengths.map((s) => <Badge key={s} tone="success"><Star className="size-4" aria-hidden /> {m.modules[s].name}</Badge>)}</div>
              </div>
            )}
            <Button asChild variant="secondary" className="mt-5 w-full"><Link to="/path/start">{m.path.retake}</Link></Button>
            <p className="mt-2 text-[0.875rem] text-muted">{m.path.retakeNote}</p>
          </section>
        </div>
      </div>
    </div>
  );
}

/** Shown before the first check-up. */
export function PathIntro({ compact = false }: { compact?: boolean }) {
  const { m } = useLang();
  return (
    <section className={cn('rounded-lg border border-teal/30 bg-teal-50 p-6', !compact && 'max-w-2xl')} aria-labelledby="path-intro">
      <RouteIcon className="size-9 text-teal" aria-hidden />
      <h2 id="path-intro" className="mt-3 text-[1.5rem] font-bold">{m.path.startTitle}</h2>
      <p className="mt-2 text-[1.0625rem] text-muted">{m.path.startDesc}</p>
      <Button asChild size="lg" className="mt-5"><Link to="/path/start">{m.path.startCta}</Link></Button>
    </section>
  );
}
