import { Loader2, Mic, Square } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { VoiceState } from '@/hooks/useVoiceInput';

/** Large tap-to-speak button with an honest status label. */
export function MicButton({ state, onStart, onStop, label, listeningLabel, size = 'lg', disabled }: {
  state: VoiceState; onStart: () => void; onStop: () => void; label: string; listeningLabel: string; size?: 'md' | 'lg'; disabled?: boolean;
}) {
  const listening = state === 'listening';
  const starting = state === 'starting';
  const dim = size === 'lg' ? 'size-28' : 'size-20';
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        {listening && <span aria-hidden className={cn('absolute inset-0 rounded-full bg-teal animate-pulse-ring')} />}
        <button
          type="button"
          disabled={disabled || starting}
          onClick={listening ? onStop : onStart}
          aria-pressed={listening}
          aria-label={listening ? listeningLabel : label}
          className={cn(
            'relative flex items-center justify-center rounded-full text-white shadow-raised transition-colors focus-visible:outline-offset-4',
            dim,
            listening ? 'bg-navy' : 'bg-teal hover:bg-teal-700',
          )}
        >
          {starting ? <Loader2 className="size-10 animate-spin" aria-hidden /> : listening ? <Square className="size-9 fill-current" aria-hidden /> : <Mic className={size === 'lg' ? 'size-12' : 'size-9'} aria-hidden />}
        </button>
      </div>
      <p className="min-h-7 text-center text-[1.0625rem] font-bold text-navy" aria-live="polite">
        {listening ? (
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="flex h-5 items-end gap-0.5">
              {[0, 1, 2, 3].map((i) => <span key={i} className="block h-5 w-1 origin-bottom rounded-full bg-teal animate-bar" style={{ animationDelay: `${i * 0.12}s` }} />)}
            </span>
            {listeningLabel}
          </span>
        ) : label}
      </p>
    </div>
  );
}
