import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Hand, Lightbulb, RotateCcw, ShieldAlert, BookOpen, ChevronRight } from 'lucide-react';
import { fillLabels } from '@/content/practiceText';
import type { L10n } from '@/types/content';
import { useLang } from '@/context/LanguageContext';
import { usePreferences } from '@/context/PreferencesContext';
import { useProgress } from '@/hooks/useProgress';
import { exerciseDone } from '@/services/learning/activity';
import { useSpeaker } from '@/hooks/useSpeech';
import { getSim, practiceSims } from '@/content/practice';
import { PracticeContext, PhoneFrame } from '@/components/practice/kit';
import { SCREENS, validAction } from '@/components/practice/screens';
import { IconTile } from '@/components/illustrations/StepIllustration';
import { ListenButton } from '@/components/voice/ListenButton';
import { Button } from '@/components/ui/button';
import { Badge, Notice, PageHeader, ProgressBar } from '@/components/ui/misc';
import NotFoundPage from './NotFoundPage';

/** List of all "Learn by Doing" exercises. */
export function PracticeListPage() {
  const { m, f, tl: tlRaw, lang } = useLang();
  const tl = (x: L10n) => fillLabels(tlRaw(x), lang);
  const { byLesson } = useProgress();
  return (
    <div>
      <PageHeader title={m.practice.title} desc={m.practice.desc} />
      <ul className="grid gap-3 md:grid-cols-2">
        {practiceSims.map((s) => {
          const done = exerciseDone(byLesson.get(s.lessonId));
          return (
            <li key={s.id}>
              <Link to={`/practice/${s.id}`} className="group flex h-full items-start gap-4 rounded-lg border border-line bg-white p-5 hover:border-navy/40">
                <IconTile name={s.icon} size="lg" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[1.125rem] font-bold text-navy group-hover:underline">{tl(s.title)}</span>
                  <span className="mt-1 block text-base text-muted">{tl(s.desc)}</span>
                  <span className="mt-2 flex flex-wrap gap-2">
                    <Badge><Hand className="size-4" aria-hidden /> {f(m.practice.steps, { n: s.steps.length })}</Badge>
                    {done && <Badge tone="success"><CheckCircle2 className="size-4" aria-hidden /> {m.practice.completed}</Badge>}
                  </span>
                </span>
                <ChevronRight className="mt-1 size-5 text-muted rtl:-scale-x-100" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Each exercise gets a fresh runner, so moving between exercises never carries over progress. */
export default function PracticeRunPage() {
  const { simId } = useParams();
  return <PracticeRunner key={simId} simId={simId} />;
}

/** Runs one exercise: shows the instruction, checks each tap on the pretend phone. */
function PracticeRunner({ simId }: { simId?: string }) {
  const sim = simId ? getSim(simId) : undefined;
  const { m, f, tl: tlRaw, lang } = useLang();
  // Practice texts name on-screen buttons as {label}; fill them in the selected language.
  const tl = (x: L10n) => fillLabels(tlRaw(x), lang);
  const { prefs } = usePreferences();
  const { update } = useProgress();
  const { speak, stop } = useSpeaker();
  const [step, setStep] = useState(0);
  const [hint, setHint] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'good' | 'wrong'; text: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const [round, setRound] = useState(0);
  const instructionRef = useRef<HTMLParagraphElement>(null);

  const current = sim?.steps[step];

  // Read each new instruction aloud (if enabled) and move focus to it for screen readers.
  useEffect(() => {
    if (!sim || finished || !current) return;
    // Move focus to the new instruction for screen readers — but not while the
    // learner is typing on the pretend phone (that would close the keyboard).
    const active = document.activeElement;
    const typing = active instanceof HTMLElement && active.closest('[data-phone]') && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName);
    if (!typing) instructionRef.current?.focus({ preventScroll: true });
    if (prefs.autoRead) speak(`practice-${sim.id}-${step}`, tl(current.instruction));
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sim?.id, step, finished, round, lang]);

  const act = useCallback((action: string, value?: string) => {
    if (!sim || finished || !current) return;
    if (action === current.expect && validAction(sim.id, current.expect, value)) {
      setHint(false);
      if (step + 1 >= sim.steps.length) {
        setFinished(true);
        setFeedback(null);
        // Record the exercise; it does not count as having started the lesson.
        // Only the exercise is recorded. "Practised on my own phone" stays the learner's own tick on the lesson.
        void update(sim.lessonId, { exerciseDoneAt: new Date().toISOString() }, { onCreate: { completionStatus: 'not_started' } });
      } else {
        setFeedback({ kind: 'good', text: m.practice.good });
        setStep(step + 1);
      }
      return;
    }
    // Wrong place or wrong input: explain and highlight the right spot.
    setHint(true);
    setFeedback({ kind: 'wrong', text: current.wrongHint ? tl(current.wrongHint) : m.practice.wrong });
  }, [sim, finished, current, step, update, m, tl]);

  const ctx = useMemo(() => ({ act, hint: hint && current ? current.expect : null, expected: current?.expect ?? '' }), [act, hint, current]);

  if (!sim) return <NotFoundPage />;
  const Screen = SCREENS[sim.id];
  const restart = () => { setStep(0); setFinished(false); setFeedback(null); setHint(false); setRound((r) => r + 1); };

  return (
    <div>
      <Link to="/practice" className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-teal"><ArrowLeft className="size-5 rtl:-scale-x-100" aria-hidden /> {m.practice.backToList}</Link>
      <PageHeader eyebrow={m.practice.title} title={tl(sim.title)} desc={tl(sim.desc)} />
      {sim.safety && <Notice tone="warning" className="mb-6"><span className="font-semibold">{tl(sim.safety)}</span></Notice>}

      <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
        {/* Instruction panel (first on mobile so it is read before tapping) */}
        <section aria-labelledby="practice-step" className="space-y-4 rounded-lg border border-line bg-white p-5 lg:sticky lg:top-24">
          {finished ? (
            <div role="status" className="space-y-4">
              <p className="flex items-center gap-2 text-[1.375rem] font-extrabold text-success"><CheckCircle2 className="size-7" aria-hidden /> {m.practice.finishedTitle}</p>
              <p className="text-[1.125rem]">{tl(sim.done)}</p>
              <ListenButton id={`practice-${sim.id}-done`} text={tl(sim.done)} />
              <p className="text-base text-muted">{m.practice.practisedNote}</p>
              <div className="flex flex-wrap gap-2">
                <Button onClick={restart}><RotateCcw className="size-5" aria-hidden /> {m.practice.again}</Button>
                <Button asChild variant="secondary"><Link to={`/lesson/${sim.lessonId}`}><BookOpen className="size-5" aria-hidden /> {m.practice.openLesson}</Link></Button>
                <Button asChild variant="ghost"><Link to="/practice">{m.practice.backToList}</Link></Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-3">
                <p id="practice-step" className="font-bold text-muted">{f(m.practice.stepOf, { n: step + 1, total: sim.steps.length })}</p>
                <div className="w-28"><ProgressBar value={(step / sim.steps.length) * 100} label={f(m.practice.stepOf, { n: step + 1, total: sim.steps.length })} /></div>
              </div>
              <p ref={instructionRef} tabIndex={-1} aria-live="polite" className="text-[1.3125rem] font-semibold leading-relaxed text-navy focus:outline-none">
                {current && tl(current.instruction)}
              </p>
              <div className="flex flex-wrap gap-2">
                {current && <ListenButton id={`practice-${sim.id}-${step}`} text={tl(current.instruction)} />}
                <Button variant="ghost" size="sm" onClick={() => setHint(true)}><Lightbulb className="size-5" aria-hidden /> {m.practice.showMe}</Button>
              </div>
              <div aria-live="assertive">
                {feedback && (
                  <Notice tone={feedback.kind === 'good' ? 'success' : 'warning'}>{feedback.text}</Notice>
                )}
              </div>
            </>
          )}
          <p className="flex items-center gap-2 border-t border-line pt-3 text-[0.9375rem] text-muted"><ShieldAlert className="size-4" aria-hidden /> {m.practice.simulated}</p>
        </section>

        <PracticeContext.Provider value={ctx}>
          <div className="lg:order-first" key={round}>
            <PhoneFrame label={m.practice.pretendPhone}>
              <Screen step={finished ? sim.steps.length - 1 : step} />
            </PhoneFrame>
          </div>
        </PracticeContext.Provider>
      </div>
    </div>
  );
}
