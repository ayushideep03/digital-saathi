import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, PhoneCall } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Notice } from '@/components/ui/misc';
import { ListenButton } from '@/components/voice/ListenButton';

export default function EmergencyPage() {
  const { m } = useLang();
  return (
    <div>
      <Link to="/safe" className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-teal"><ArrowLeft className="size-5 rtl:-scale-x-100" aria-hidden /> {m.safe.title}</Link>
      <header className="rounded-lg bg-danger p-6 text-white sm:p-8">
        <h1 className="text-[1.875rem] font-extrabold !text-white sm:text-[2.125rem]">{m.emergency.title}</h1>
        <p className="mt-2 text-[1.125rem] text-white/90">{m.emergency.desc}</p>
        <p className="mt-6 text-[1rem] font-semibold text-white/85">{m.emergency.helplineLabel}</p>
        <p className="text-[3.5rem] font-extrabold leading-none tracking-tight">1930</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="bg-white !text-danger hover:bg-white/90"><a href="tel:1930"><PhoneCall className="size-6" aria-hidden /> {m.emergency.call}</a></Button>
          <Button asChild size="lg" variant="secondary" className="border-white/40 bg-transparent !text-white hover:bg-white/10">
            <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer">{m.emergency.portal} <ExternalLink className="size-5" aria-hidden /></a>
          </Button>
        </div>
      </header>

      <section aria-labelledby="steps" className="mt-8 rounded-lg border border-line bg-white p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 id="steps" className="text-[1.375rem] font-bold">{m.emergency.stepsTitle}</h2>
          <ListenButton id="emergency-steps" text={m.emergency.steps.join('. ')} />
        </div>
        <ol className="space-y-4">
          {m.emergency.steps.map((s, i) => (
            <li key={s} className="flex gap-4">
              <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy font-bold text-white">{i + 1}</span>
              <span className="pt-1.5 text-[1.125rem]">{s}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-6 space-y-3">
        <Notice tone="info">
          {m.emergency.chakshu}{' '}
          <a href="https://sancharsaathi.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">sancharsaathi.gov.in</a>
        </Notice>
        <Notice tone="neutral">{m.emergency.disclaimer}</Notice>
        <p><Link to="/help" className="font-semibold text-teal underline underline-offset-4">{m.emergency.volunteer}</Link></p>
      </div>
    </div>
  );
}
