import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { L10n, Lang } from '@/types/content';
import { messages, LANGS } from '@/services/translation';
import type { Messages } from '@/locales/en';
import { fmt, readStore, writeStore } from '@/lib/utils';

interface LanguageValue {
  lang: Lang;
  setLang: (l: Lang) => void;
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
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = readStore<Lang | null>(KEY, null);
    return saved && LANGS.includes(saved) ? saved : 'en';
  });

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    writeStore(KEY, l);
  }, []);

  useEffect(() => {
    // Devanagari gets lang="hi" (font + line height); Hinglish is Hindi in Latin script.
    document.documentElement.lang = lang === 'hi' ? 'hi' : lang === 'hinglish' ? 'hi-Latn' : 'en-IN';
  }, [lang]);

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      setLang,
      m: messages[lang],
      f: fmt,
      tl: (v) => (v ? v[lang] || v.en : ''),
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
