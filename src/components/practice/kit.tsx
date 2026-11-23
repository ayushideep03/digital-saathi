/**
 * Building blocks for the pretend phone used by "Learn by Doing".
 * Screens report actions through PracticeContext; the runner checks them.
 */
import { createContext, useContext, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { ArrowLeft, BatteryFull, Signal, Wifi } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLang } from '@/context/LanguageContext';
import { langProps } from '@/services/translation';
import { pt } from '@/content/practiceText';

export interface PracticeCtx {
  /** Report an action (and optional value) to the runner. */
  act: (action: string, value?: string) => void;
  /** Action currently being hinted (highlighted), if any. */
  hint: string | null;
  /** Expected action of the current step. */
  expected: string;
}

export const PracticeContext = createContext<PracticeCtx>({ act: () => {}, hint: null, expected: '' });
export const usePractice = () => useContext(PracticeContext);

/** Highlight style for the element the learner should tap. */
export function hintClass(on: boolean) {
  return on ? 'relative z-10 ring-4 ring-amber ring-offset-2 ring-offset-white animate-pulse' : '';
}

/** A tappable element on the pretend screen. */
export function Tap({ action, value, className, children, ...rest }: { action: string; value?: string } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const { act, hint } = usePractice();
  return (
    <button type="button" {...rest} onClick={() => act(action, value)} className={cn('transition-transform active:scale-95', hintClass(hint === action), className)}>
      {children}
    </button>
  );
}

/** Phone body with status bar. Everything inside is in the selected language. */
export function PhoneFrame({ label, children }: { label: string; children: ReactNode }) {
  const { lang } = useLang();
  return (
    <div className="mx-auto w-full max-w-[340px]" data-phone {...langProps(lang)}>
      <div role="region" aria-label={label} className="overflow-hidden rounded-[34px] border-[7px] border-navy bg-navy shadow-raised">
        <div className="flex items-center justify-between bg-white px-5 pb-1 pt-2 text-[0.75rem] font-bold text-ink" dir="ltr">
          <span>10:30</span>
          <span className="h-1.5 w-14 rounded-full bg-navy/80" aria-hidden />
          <span className="flex items-center gap-1" aria-hidden><Signal className="size-3.5" /><Wifi className="size-3.5" /><BatteryFull className="size-4" /></span>
        </div>
        <div className="relative h-[560px] overflow-y-auto bg-white text-[0.9375rem] leading-snug text-ink">{children}</div>
      </div>
    </div>
  );
}

/** App top bar with optional back arrow (back is decorative in practice). */
export function AppBar({ title, color = 'bg-navy', back }: { title: string; color?: string; back?: boolean }) {
  return (
    <div className={cn('flex items-center gap-3 px-4 py-3 text-white', color)}>
      {back && <ArrowLeft className="size-5 rtl:-scale-x-100" aria-hidden />}
      <span className="text-[1.0625rem] font-bold">{title}</span>
    </div>
  );
}

/** Home screen app icon. */
export function AppIcon({ action, label, color, children, decorative }: { action: string; label: string; color: string; children: ReactNode; decorative?: boolean }) {
  const { act, hint } = usePractice();
  return (
    <button
      type="button"
      onClick={() => act(decorative ? `other:${label}` : action)}
      className="flex flex-col items-center gap-1 rounded-xl p-1"
      aria-label={label}
    >
      <span className={cn('flex size-14 items-center justify-center rounded-2xl text-white shadow-soft', color, hintClass(hint === action && !decorative))} aria-hidden>{children}</span>
      <span className="text-[0.75rem] font-semibold text-ink">{label}</span>
    </button>
  );
}

/** Home screen wallpaper with a grid of apps. */
export function HomeScreen({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-full bg-gradient-to-b from-softblue to-teal-50 px-4 pt-8">
      <p className="mb-6 text-center text-[2rem] font-light text-navy" aria-hidden dir="ltr">10:30</p>
      <div className="grid grid-cols-4 gap-x-2 gap-y-5">{children}</div>
    </div>
  );
}

/** On-screen number keypad (used for amounts, PINs and phone numbers). */
export function Keypad({ onKey, okAction, okLabel = '✓', highlightOk }: { onKey: (k: string) => void; okAction: () => void; okLabel?: string; highlightOk?: boolean }) {
  const { lang } = useLang();
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', 'ok'];
  return (
    <div className="grid grid-cols-3 gap-2 bg-sand/60 p-3" dir="ltr">
      {keys.map((k) => k === 'ok' ? (
        <button key={k} type="button" onClick={okAction} aria-label={okLabel === '✓' ? pt('confirm', lang) : okLabel}
          className={cn('min-h-12 rounded-lg bg-teal text-lg font-bold text-white', hintClass(!!highlightOk))}>{okLabel}</button>
      ) : (
        <button key={k} type="button" onClick={() => onKey(k)} aria-label={k === '⌫' ? pt('delete', lang) : k}
          className="min-h-12 rounded-lg bg-white text-xl font-semibold text-ink shadow-soft active:bg-softblue">{k}</button>
      ))}
    </div>
  );
}
