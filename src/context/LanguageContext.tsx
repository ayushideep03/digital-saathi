import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { L10n, Lang } from '@/types/content';
import { messages, LANGS, langTag, langDir, langScript } from '@/services/translation';
import type { Messages } from '@/locales/en';
import { fmt, readStore, writeStore } from '@/lib/utils';

interface LanguageValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** False until the learner has picked a language (first visit). */
  chosen: boolean;
  /** Typed UI strings for the current language. */
  m: Messages;
  /** Format a string with {placeholders}. */
  f: typeof fmt;
  /** Pick the current language from translated content. */
  tl: (v: L10n | undefined) => string;
}

const LanguageContext = createContext<LanguageValue | null>(null);
const KEY = 'ds.lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [saved] = useState(() => {
    const v = readStore<Lang | null>(KEY, null);
    return v && LANGS.includes(v) ? v : null;
  });
  const [lang, setLangState] = useState<Lang>(saved ?? 'en');
  const [chosen, setChosen] = useState(saved !== null);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    setChosen(true);
    writeStore(KEY, l);
  }, []);

  useEffect(() => {
    // lang drives screen-reader pronunciation; dir flips the layout for Urdu;
    // data-script picks the font (Latin, Devanagari or Nastaliq).
    const root = document.documentElement;
    root.lang = langTag[lang];
    root.dir = langDir[lang];
    root.dataset.script = langScript[lang];
  }, [lang]);

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      setLang,
      chosen,
      m: messages[lang],
      f: fmt,
      tl: (v) => (v ? v[lang] || v.en : ''),
    }),
    [lang, setLang, chosen],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
