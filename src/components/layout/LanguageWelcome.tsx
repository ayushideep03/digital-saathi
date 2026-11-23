/**
 * First step of the journey: on the first visit the learner chooses a
 * language before entering the app. Each option is written in its own
 * script and can be heard aloud; "Continue" is labelled in the picked
 * language. The choice is saved and the whole app follows it.
 */
import { useState, type ReactNode } from 'react';
import { ArrowRight, Check, Volume2 } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { useSpeaker } from '@/hooks/useSpeech';
import { LANGS, langProps, messages } from '@/services/translation';
import { SAMPLE } from '@/components/layout/LanguageSwitcher';
import { LogoMark } from '@/components/layout/Logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Lang } from '@/types/content';

function LanguageWelcome() {
  const { setLang } = useLang();
  const { speak, speakingId } = useSpeaker();
  const [picked, setPicked] = useState<Lang | null>(null);

  return (
    <div className="flex min-h-dvh flex-col bg-ivory">
      <main id="main" className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pb-32 pt-8 sm:pt-12">
        <div className="flex items-center gap-3">
          <LogoMark />
          <span className="leading-tight">
            <span lang="en" dir="ltr" className="block text-[1.1875rem] font-extrabold tracking-tight text-navy">Digital Saathi</span>
            <span lang="hi" className="block text-[0.8125rem] font-semibold text-muted">डिजिटल साथी</span>
          </span>
        </div>
        <h1 className="mt-8 space-y-1">
          {LANGS.map((l, i) => (
            <span key={l} {...langProps(l)} className={cn('block font-extrabold text-navy', i === 0 ? 'text-[1.75rem]' : 'text-[1.125rem] text-navy/80')}>
              {messages[l].welcome.choose}
            </span>
          ))}
        </h1>

        <div role="radiogroup" aria-label={LANGS.map((l) => messages[l].welcome.choose).join(' / ')} className="mt-6 grid gap-3">
          {LANGS.map((l) => {
            const selected = picked === l;
            return (
              <div key={l} className={cn('flex items-stretch overflow-hidden rounded-lg border-2 bg-white', selected ? 'border-teal ring-2 ring-teal/30' : 'border-line')}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setPicked(l)}
                  className="flex min-h-[4.5rem] flex-1 items-center gap-3 px-4 py-3 text-start hover:bg-softblue"
                >
                  <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full border-2', selected ? 'border-teal bg-teal text-white' : 'border-sand-300')} aria-hidden>
                    {selected && <Check className="size-4" />}
                  </span>
                  <span {...langProps(l)} className="min-w-0">
                    <span className="block text-[1.375rem] font-bold leading-tight text-navy">{messages[l].langNames[l]}</span>
                    <span className="block text-base text-muted">{SAMPLE[l]}</span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => speak(`welcome-${l}`, SAMPLE[l], l)}
                  aria-label={`${messages[l].common.listen}: ${messages[l].langNames[l]}`}
                  className={cn('flex w-16 shrink-0 items-center justify-center border-s border-line text-teal hover:bg-teal-50', speakingId === `welcome-${l}` && 'bg-teal-50')}
                >
                  <Volume2 className="size-6" aria-hidden />
                </button>
              </div>
            );
          })}
        </div>

        {picked && <p {...langProps(picked)} className="mt-4 text-base text-muted">{messages[picked].welcome.changeLater}</p>}
      </main>

      {/* The main action stays reachable at the bottom of a phone screen. */}
      <div className="fixed inset-x-0 bottom-0 border-t border-line bg-white/95 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
        <div className="mx-auto max-w-xl">
          <Button
            type="button"
            size="lg"
            className="min-h-16 w-full text-[1.25rem] font-bold"
            disabled={!picked}
            onClick={() => picked && setLang(picked)}
            {...(picked ? langProps(picked) : {})}
          >
            {picked ? messages[picked].welcome.continue : LANGS.map((l) => messages[l].welcome.choose).slice(0, 2).join(' · ')}
            {picked && <ArrowRight className="size-6 rtl:-scale-x-100" aria-hidden />}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** Shows the language screen until a language has been chosen, then the app. */
export function LanguageGate({ children }: { children: ReactNode }) {
  const { chosen } = useLang();
  return chosen ? <>{children}</> : <LanguageWelcome />;
}
