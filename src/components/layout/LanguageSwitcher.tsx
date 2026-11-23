import { Check, Languages } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { useLang } from '@/context/LanguageContext';
import { LANGS, langProps } from '@/services/translation';
import { cn } from '@/lib/utils';
import type { Lang } from '@/types/content';

export const SAMPLE: Record<Lang, string> = {
  en: 'Namaste! Welcome.',
  hi: 'नमस्ते! आपका स्वागत है।',
  hinglish: 'Namaste! Aapka swagat hai.',
  ur: 'آداب! خوش آمدید۔',
  gbm: 'सेवा लगाणु छौं! तुमरु स्वागत च।',
};

/** Inline list of language options (used in the dialog and in Settings). */
export function LanguageOptions({ onPicked }: { onPicked?: () => void }) {
  const { lang, setLang, m } = useLang();
  return (
    <div role="radiogroup" aria-label={m.nav.language} className="grid gap-2">
      {LANGS.map((l) => (
        <button
          key={l}
          role="radio"
          aria-checked={lang === l}
          onClick={() => { setLang(l); onPicked?.(); }}
          className={cn(
            'flex min-h-14 items-center justify-between gap-3 rounded-md border px-4 py-3 text-start transition-colors',
            lang === l ? 'border-teal bg-teal-50 ring-1 ring-teal' : 'border-sand-300 bg-white hover:border-navy/40',
          )}
        >
          <span>
            <span {...langProps(l)} className="block text-[1.125rem] font-bold text-navy">{m.langNames[l]}</span>
            <span {...langProps(l)} className="block text-base text-muted">{SAMPLE[l]}</span>
          </span>
          {lang === l && <Check className="size-6 text-teal" aria-hidden />}
        </button>
      ))}
    </div>
  );
}

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, m } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        className="inline-flex min-h-12 items-center gap-2 rounded-md border border-line bg-white px-3 font-semibold text-navy hover:bg-softblue"
        aria-label={`${m.nav.language}: ${m.langNames[lang]}`}
      >
        <Languages className="size-5" aria-hidden />
        <span className={cn(compact && 'sr-only sm:not-sr-only')}>{m.langNames[lang]}</span>
      </DialogTrigger>
      <DialogContent title={m.nav.language} description={m.settings.languageNote} closeLabel={m.common.close}>
        <LanguageOptions onPicked={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
