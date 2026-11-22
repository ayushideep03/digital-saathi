import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import type { LessonStep } from '@/types/content';
import { Button } from '@/components/ui/button';
import { Notice } from '@/components/ui/misc';
import { cn } from '@/lib/utils';

function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  // Never present the steps already in order.
  if (a.every((x, i) => x === arr[i]) && a.length > 1) [a[0], a[1]] = [a[1], a[0]];
  return a;
}

/** Practice activity: tap the lesson's steps in the correct order. */
export function OrderPractice({ steps, onSolved }: { steps: LessonStep[]; onSolved: () => void }) {
  const { m, tl } = useLang();
  const items = useMemo(() => steps.slice(0, 5).map((s, i) => ({ i, text: tl(s.text) })), [steps, tl]);
  const [seed, setSeed] = useState(7);
  const shuffled = useMemo(() => shuffle(items, seed), [items, seed]);
  const [picked, setPicked] = useState<number[]>([]);

  const complete = picked.length === items.length;
  const correct = complete && picked.every((v, i) => v === i);

  const pick = (i: number) => {
    if (picked.includes(i) || complete) return;
    const next = [...picked, i];
    setPicked(next);
    if (next.length === items.length && next.every((v, k) => v === k)) onSolved();
  };

  return (
    <div>
      <p className="mb-3 text-muted">{m.lesson.orderHelp}</p>
      <ul className="grid gap-2">
        {shuffled.map((item) => {
          const pos = picked.indexOf(item.i);
          return (
            <li key={item.i}>
              <button
                type="button"
                onClick={() => pick(item.i)}
                disabled={pos >= 0 || complete}
                aria-label={pos >= 0 ? `${pos + 1}: ${item.text}` : item.text}
                className={cn(
                  'flex min-h-14 w-full items-center gap-3 rounded-md border px-4 py-3 text-start transition-colors',
                  pos >= 0 ? 'border-teal bg-teal-50' : 'border-sand-300 bg-white hover:border-navy/40',
                  complete && !correct && pos >= 0 && picked[pos] !== pos && 'border-danger/50 bg-danger-50',
                )}
              >
                <span aria-hidden className={cn('flex size-8 shrink-0 items-center justify-center rounded-full border-2 font-bold', pos >= 0 ? 'border-teal bg-teal text-white' : 'border-sand-300 text-transparent')}>
                  {pos >= 0 ? pos + 1 : '·'}
                </span>
                <span>{item.text}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="mt-3">
        {complete && (correct
          ? <Notice tone="success">{m.lesson.orderCorrect}</Notice>
          : <Notice tone="warning">{m.lesson.orderWrong}</Notice>)}
      </div>
      {(picked.length > 0) && (
        <Button type="button" variant="ghost" size="sm" className="mt-2" onClick={() => { setPicked([]); if (complete && !correct) setSeed((s) => s + 3); }}>
          <RotateCcw className="size-4" aria-hidden /> {m.lesson.reset}
        </Button>
      )}
    </div>
  );
}
