import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ClipboardPaste, Link2, Loader2, ShieldAlert, ShieldQuestion, AlertTriangle, Info, Sparkles, Eraser, CheckSquare } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { useOnline } from '@/hooks/useOnline';
import { analyzeMessage, type AnalysisResult, type RiskLevel } from '@/services/security/scamRules';
import { messages, LANGS } from '@/services/translation';
import type { Lang } from '@/types/content';
import { Button } from '@/components/ui/button';
import { Notice, PageHeader, inputClass } from '@/components/ui/misc';
import { ListenButton } from '@/components/voice/ListenButton';
import { cn } from '@/lib/utils';

const RISK_STYLE: Record<RiskLevel, { cls: string; icon: typeof Info }> = {
  none: { cls: 'bg-softblue text-navy border-navy/20', icon: Info },
  verify: { cls: 'bg-amber-50 text-[#6b4510] border-amber/40', icon: ShieldQuestion },
  suspicious: { cls: 'bg-[#f7e6cc] text-[#6b4510] border-amber', icon: AlertTriangle },
  high: { cls: 'bg-danger-50 text-[#7a2b2b] border-danger', icon: ShieldAlert },
};

/** Fictional sample messages so evaluators can try the checker quickly. */
const SAMPLES = [
  'Dear Customer, your SBI account will be BLOCKED today. Update your KYC immediately: http://sbi-kyc-update.example.xyz Share OTP with our executive to avoid suspension.',
  'Badhai ho! Aapne KBC lucky draw mein Rs 25,00,000 jeete hain. Prize lene ke liye processing fee Rs 4,999 turant bhejein. Kisi ko mat batana.',
  'Hi Papa, I reached Delhi safely. Will call you in the evening after dinner.',
];

export default function MessageCheckerPage() {
  const { m, lang } = useLang();
  const online = useOnline();
  const [text, setText] = useState('');
  const [explainLang, setExplainLang] = useState<Lang>(lang);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ r: AnalysisResult; lang: Lang } | null>(null);
  const [ai, setAi] = useState<{ state: 'idle' | 'loading' | 'done' | 'unavailable' | 'error'; text?: string }>({ state: 'idle' });
  const resultRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const msg = text.trim();
    if (!msg) { setError(m.checker.empty); areaRef.current?.focus(); return; }
    if (msg.length > 2000) { setError(m.checker.tooLong); return; }
    setError('');
    // Rules run on the device first: instant and works offline.
    const r = analyzeMessage(msg);
    setResult({ r, lang: explainLang });
    requestAnimationFrame(() => resultRef.current?.focus());
    if (!online) { setAi({ state: 'unavailable' }); return; }
    setAi({ state: 'loading' });
    try {
      const res = await fetch('/api/explain-message', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message: msg, lang: explainLang }),
      });
      const body = await res.json();
      if (body.configured === false) setAi({ state: 'unavailable' });
      else if (body.explanation) setAi({ state: 'done', text: body.explanation });
      else setAi({ state: 'error' });
    } catch {
      setAi({ state: 'unavailable' });
    }
  };

  const paste = async () => {
    try {
      const t = await navigator.clipboard.readText();
      if (t) { setText(t.slice(0, 2000)); setError(''); }
    } catch {
      areaRef.current?.focus();
    }
  };

  const rm = result ? messages[result.lang] : m;
  const rl = result?.lang === 'hi' ? 'hi' : undefined;
  const ruleExplanation = result
    ? [rm.checker.riskDesc[result.r.level], ...result.r.signals.slice(0, 3).map((s) => rm.checker.signals[s.id].why)].join(' ')
    : '';

  return (
    <div>
      <Link to="/safe" className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-teal"><ArrowLeft className="size-5" aria-hidden /> {m.safe.title}</Link>
      <PageHeader title={m.checker.title} desc={m.checker.desc} />

      <form onSubmit={onSubmit} noValidate className="rounded-lg border border-line bg-white p-5 sm:p-6">
        <Notice tone="info" className="mb-5">{m.checker.privacy}</Notice>
        <label htmlFor="msg" className="mb-2 block font-semibold text-navy">{m.checker.label}</label>
        <textarea
          id="msg" ref={areaRef} rows={6} maxLength={2100} value={text}
          onChange={(e) => { setText(e.target.value); setError(''); }}
          placeholder={m.checker.placeholder}
          aria-invalid={!!error} aria-describedby={error ? 'msg-error' : undefined}
          className={cn(inputClass, 'resize-y')}
          autoComplete="off" spellCheck={false}
        />
        {error && <p id="msg-error" role="alert" className="mt-2 font-semibold text-danger">{error}</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          {'clipboard' in navigator && (
            <Button type="button" variant="secondary" size="sm" onClick={paste}><ClipboardPaste className="size-4" aria-hidden /> {m.checker.paste}</Button>
          )}
          {text && <Button type="button" variant="ghost" size="sm" onClick={() => { setText(''); setResult(null); setAi({ state: 'idle' }); }}><Eraser className="size-4" aria-hidden /> {m.checker.clear}</Button>}
        </div>

        <details className="mt-4 text-base">
          <summary className="cursor-pointer font-semibold text-teal">{m.scams.example} ({m.common.demoBadge})</summary>
          <p className="mt-2 text-muted">{m.scams.exampleNote}</p>
          <ul className="mt-2 grid gap-2">
            {SAMPLES.map((s, i) => (
              <li key={i}><button type="button" onClick={() => { setText(s); setError(''); }} className="w-full rounded-md border border-sand-300 bg-ivory p-3 text-left hover:border-navy/40">{s}</button></li>
            ))}
          </ul>
        </details>

        <fieldset className="mt-5">
          <legend className="mb-2 font-semibold text-navy">{m.checker.explainIn}</legend>
          <div className="flex flex-wrap gap-2">
            {LANGS.map((l) => (
              <label key={l} className={cn('inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 font-semibold', explainLang === l ? 'border-navy bg-navy text-white' : 'border-sand-300 bg-white text-navy')}>
                <input type="radio" name="explain" className="sr-only" checked={explainLang === l} onChange={() => setExplainLang(l)} />
                <span lang={l === 'hi' ? 'hi' : undefined}>{m.langNames[l]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto"><ShieldQuestion className="size-5" aria-hidden /> {m.checker.analyse}</Button>
      </form>

      {result && (
        <section ref={resultRef} tabIndex={-1} aria-labelledby="result-title" className="mt-8 space-y-6 focus:outline-none" lang={rl}>
          <h2 id="result-title" className="text-[1.5rem] font-bold">{rm.checker.resultTitle}</h2>
          {(() => {
            const st = RISK_STYLE[result.r.level];
            const Icon = st.icon;
            return (
              <div className={cn('rounded-lg border-2 p-5', st.cls)} role="status">
                <p className="flex items-center gap-3 text-[1.375rem] font-extrabold"><Icon className="size-8 shrink-0" aria-hidden /> {rm.checker.risk[result.r.level]}</p>
                <p className="mt-2 text-[1.125rem]">{rm.checker.riskDesc[result.r.level]}</p>
              </div>
            );
          })()}

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-line bg-white p-5">
              <h3 className="mb-3 text-[1.1875rem] font-bold">{rm.checker.signsTitle}</h3>
              {result.r.signals.length === 0 ? <p className="text-muted">{rm.checker.noSigns}</p> : (
                <ul className="space-y-4">
                  {result.r.signals.map((s) => (
                    <li key={s.id} className="flex gap-3">
                      <AlertTriangle className="mt-1 size-5 shrink-0 text-amber" aria-hidden />
                      <div>
                        <p className="font-bold text-navy">{rm.checker.signals[s.id].label}</p>
                        <p className="text-base text-muted">{rm.checker.signals[s.id].why}</p>
                        {s.id !== 'link' && s.id !== 'shortLink' && s.id !== 'badDomain' && <p className="mt-1 text-[0.9375rem] text-muted">“{s.matches[0]}”</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="rounded-lg border border-line bg-white p-5">
              <h3 className="mb-3 text-[1.1875rem] font-bold">{rm.checker.actionsTitle}</h3>
              <ul className="space-y-3">
                {result.r.actions.map((a) => (
                  <li key={a} className="flex gap-3"><CheckSquare className="mt-1 size-5 shrink-0 text-teal" aria-hidden /><span>{rm.checker.actions[a]}</span></li>
                ))}
              </ul>
            </div>
          </div>

          {result.r.links.length > 0 && (
            <div className="rounded-lg border border-line bg-white p-5">
              <h3 className="mb-1 text-[1.1875rem] font-bold">{rm.checker.linksTitle}</h3>
              <p className="mb-3 text-base text-muted">{rm.checker.linksNote}</p>
              <ul className="space-y-2">
                {result.r.links.map((l) => (
                  <li key={l.raw} className="flex items-start gap-2 break-all rounded-md bg-ivory p-3 font-mono text-[0.9375rem]">
                    <Link2 className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden /> <span>{l.host}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-lg bg-teal-50 p-5">
            <h3 className="mb-2 flex items-center gap-2 text-[1.1875rem] font-bold"><Sparkles className="size-5 text-teal" aria-hidden /> {rm.checker.aiTitle}</h3>
            {ai.state === 'loading' && <p className="flex items-center gap-2 text-muted"><Loader2 className="size-5 animate-spin" aria-hidden /> {rm.checker.aiLoading}</p>}
            {ai.state === 'done' && ai.text && (
              <>
                <p className="whitespace-pre-line text-[1.125rem]">{ai.text}</p>
                <p className="mt-3 text-base text-muted">{rm.checker.aiNote}</p>
                <div className="mt-3"><ListenButton id="checker-ai" text={ai.text} lang={result.lang} /></div>
              </>
            )}
            {(ai.state === 'unavailable' || ai.state === 'error') && (
              <>
                <p className="text-[1.125rem]">{ruleExplanation}</p>
                <p className="mt-3 text-base text-muted">{online ? rm.checker.aiDemoNote : rm.checker.offlineNote}</p>
                <div className="mt-3"><ListenButton id="checker-rule" text={ruleExplanation} lang={result.lang} /></div>
              </>
            )}
          </div>

          <div className="rounded-lg border border-line bg-white p-5">
            <h3 className="mb-3 text-[1.1875rem] font-bold">{rm.checker.verifyTitle}</h3>
            <ol className="list-decimal space-y-2 pl-6">{rm.checker.verifySteps.map((s) => <li key={s}>{s}</li>)}</ol>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild variant="danger" size="sm"><a href="tel:1930">{m.emergency.call}</a></Button>
              <Button asChild variant="secondary" size="sm"><Link to="/safe/emergency">{m.emergency.stepsTitle}</Link></Button>
            </div>
          </div>
          <p className="text-base font-semibold text-muted">{rm.checker.noGuarantee}</p>
        </section>
      )}
    </div>
  );
}
