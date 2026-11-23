import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { readStore, writeStore } from '@/lib/utils';

export type TextSize = 'normal' | 'large' | 'larger' | 'largest';
export interface Preferences {
  textSize: TextSize;
  highContrast: boolean;
  reduceMotion: boolean;
  voiceRate: 'slow' | 'normal';
  autoRead: boolean;
  /** Chosen ElevenLabs voice id (undefined = the default voice). */
  voiceId?: string;
  /** Chosen Gemini voice (undefined = the default warm female voice). */
  geminiVoice?: string;
}

const DEFAULTS: Preferences = { textSize: 'normal', highContrast: false, reduceMotion: false, voiceRate: 'normal', autoRead: true };
const SCALE: Record<TextSize, number> = { normal: 1, large: 1.125, larger: 1.25, largest: 1.375 };
const KEY = 'ds.prefs';

const Ctx = createContext<{ prefs: Preferences; update: (p: Partial<Preferences>) => void } | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Preferences>(() => ({ ...DEFAULTS, ...readStore<Partial<Preferences>>(KEY, {}) }));

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--ds-font-scale', String(SCALE[prefs.textSize]));
    root.dataset.contrast = prefs.highContrast ? 'high' : 'normal';
    root.dataset.motion = prefs.reduceMotion ? 'reduced' : 'full';
    writeStore(KEY, prefs);
  }, [prefs]);

  const value = useMemo(() => ({ prefs, update: (p: Partial<Preferences>) => setPrefs((s) => ({ ...s, ...p })) }), [prefs]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePreferences() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('usePreferences must be used inside PreferencesProvider');
  return ctx;
}
