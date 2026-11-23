import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, RotateCcw, MessageCircle, Phone, QrCode, Mail, MessageSquare, ArrowRight } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { simulatorScenarios } from '@/content/simulator';
import { Button } from '@/components/ui/button';
import { Notice, PageHeader, ProgressBar } from '@/components/ui/misc';
import { ListenButton } from '@/components/voice/ListenButton';
import { cn } from '@/lib/utils';

const CHANNEL_ICON = { sms: MessageSquare, whatsapp: MessageCircle, call: Phone, qr: QrCode, email: Mail };

export default function SimulatorPage() {
  const { m, f, tl } = useLang();
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = simulatorScenarios.length;
  const s = simulatorScenarios[index];
  const Icon = CHANNEL_ICON[s.channel];

  // Keep keyboard and screen-reader focus: to the feedback after a choice,
  // to the next scenario's title after "Next".
  const feedbackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const choose = (i: number) => {
    if (choice !== null) return;
    setChoice(i);
    if (s.choices[i].safe) setScore((x) => x + 1);
    requestAnimationFrame(() => feedbackRef.current?.focus());
  };
  const next = () => {
    if (index + 1 >= total) { setFinished(true); return; }
    setIndex(index + 1);
    setChoice(null);
    requestAnimationFrame(() => titleRef.current?.focus());
  };
  const restart = () => { setIndex(0); setChoice(null); setScore(0); setFinished(false); };

  return (
    <div>
      <Link to="/safe" className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-teal"><ArrowLeft className="size-5 rtl:-scale-x-100" aria-hidden /> {m.safe.title}</Link>
      <PageHeader title={m.simulator.title} desc={m.simulator.desc} />
      <Notice tone="neutral" className="mb-6">{m.simulator.disclaimer}</Notice>

      {finished ? (
        <section className="rounded-lg border border-line bg-white p-6 text-center" role="status">
          <p className="text-[2.5rem] font-extrabold text-navy">{score} / {total}</p>
          <p className="mt-2 text-[1.25rem] font-bold">{f(m.simulator.summary, { score, total })}</p>
          <p className="mt-2 text-muted">{score >= total - 1 ? m.simulator.summaryGood : m.simulator.summaryMore}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={restart}><RotateCcw className="size-5" aria-hidden /> {m.simulator.restart}</Button>
            <Button asChild variant="secondary"><Link to="/safe/scams">{m.safe.scamsTitle}</Link></Button>
          </div>
        </section>
      ) : (
        <section aria-labelledby="scenario-title">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="font-semibold text-muted">{f(m.simulator.scenarioOf, { n: index + 1, total })}</p>
            <div className="w-40"><ProgressBar value={(index / total) * 100} label={f(m.simulator.scenarioOf, { n: index + 1, total })} /></div>
          </div>
          <h2 id="scenario-title" ref={titleRef} tabIndex={-1} className="mb-4 text-[1.5rem] font-bold focus:outline-none">{tl(s.title)}</h2>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,340px)_1fr]">
            {/* Simulated phone screen */}
            <div className="mx-auto w-full max-w-[340px] rounded-[28px] border-[6px] border-navy bg-ivory p-3 shadow-raised">
              <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-navy/70" aria-hidden />
              <div className="flex items-center gap-2 border-b border-line pb-2">
                <span className="flex size-9 items-center justify-center rounded-full bg-sand"><Icon className="size-5 text-navy" aria-hidden /></span>
                <span>
                  <span className="block text-[0.9375rem] font-bold text-navy">{s.sender}</span>
                  <span className="block text-[0.8125rem] text-muted">{m.simulator.channel[s.channel]}</span>
                </span>
              </div>
              <div className="mt-3 rounded-lg rounded-ss-sm bg-white p-3 text-[1.0625rem] shadow-soft">{tl(s.message)}</div>
              <div className="mt-3"><ListenButton id={`sim-${s.id}`} text={tl(s.message)} variant="ghost" /></div>
            </div>

            <div>
              <fieldset>
                <legend className="mb-3 text-[1.25rem] font-bold text-navy">{tl(s.question) || m.simulator.whatDo}</legend>
                <div className="grid gap-2">
                  {s.choices.map((c, i) => {
                    const picked = choice === i;
                    const reveal = choice !== null;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => choose(i)}
                        disabled={reveal}
                        aria-pressed={picked}
                        className={cn(
                          'flex min-h-14 items-start gap-3 rounded-md border px-4 py-3 text-start font-semibold',
                          !reveal && 'border-sand-300 bg-white hover:border-navy/40',
                          reveal && c.safe && 'border-success bg-success-50',
                          reveal && picked && !c.safe && 'border-danger bg-danger-50',
                          reveal && !picked && !c.safe && 'border-line bg-white opacity-70',
                        )}
                      >
                        {reveal && c.safe && <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />}
                        {reveal && picked && !c.safe && <XCircle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden />}
                        <span>{tl(c.label)}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {choice !== null && (
                <div ref={feedbackRef} tabIndex={-1} className="mt-5 space-y-4 focus:outline-none" aria-live="polite">
                  <Notice tone={s.choices[choice].safe ? 'success' : 'danger'} title={s.choices[choice].safe ? m.simulator.safeChoice : m.simulator.unsafeChoice}>
                    {tl(s.choices[choice].feedback)}
                  </Notice>
                  <div className="rounded-md bg-teal-50 p-4">
                    <p className="font-bold text-navy">{m.simulator.takeaway}</p>
                    <p>{tl(s.lesson)}</p>
                  </div>
                  <Button onClick={next}>{index + 1 >= total ? m.simulator.finish : m.simulator.next} <ArrowRight className="size-5 rtl:-scale-x-100" aria-hidden /></Button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
