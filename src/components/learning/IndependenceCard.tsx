import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, CircleDot, Hand } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { independence, type AreaStatus } from '@/services/learning/independence';
import type { LessonProgress } from '@/services/data/types';
import { cn, fmt } from '@/lib/utils';

const STATUS_UI: Record<AreaStatus, { icon: typeof Circle; cls: string }> = {
  completed: { icon: CheckCircle2, cls: 'text-success' },
  needsPractice: { icon: Hand, cls: 'text-amber' },
  inProgress: { icon: CircleDot, cls: 'text-teal' },
  notStarted: { icon: Circle, cls: 'text-sand-300' },
};

/** Overall "digital independence" percentage with a status for each area. */
export function IndependenceCard({ byLesson, compact = false }: { byLesson: Map<string, LessonProgress>; compact?: boolean }) {
  const { m } = useLang();
  const { overall, areas } = independence(byLesson);
  return (
    <section aria-labelledby="independence-title" className="rounded-lg bg-navy p-5 text-white sm:p-6">
      <div className="flex items-end justify-between gap-4">
        <h2 id="independence-title" className="text-[1.25rem] font-bold !text-white">{m.independence.title}</h2>
        <p className="text-[2.25rem] font-extrabold leading-none text-[#7fd3a8]">{overall}%</p>
      </div>
      <div role="progressbar" aria-valuenow={overall} aria-valuemin={0} aria-valuemax={100} aria-label={m.independence.title} className="mt-3 h-3 overflow-hidden rounded-full bg-white/15">
        <div className="h-full rounded-full bg-[#4fb383] transition-[width]" style={{ width: `${overall}%` }} />
      </div>
      <ul className="mt-4 divide-y divide-white/10">
        {areas.map((a) => {
          const ui = STATUS_UI[a.status];
          return (
            <li key={a.module}>
              <Link to={`/learn/${a.module}`} className="flex min-h-12 items-center gap-3 py-2 hover:bg-white/5">
                <ui.icon className={cn('size-6 shrink-0', ui.cls)} aria-hidden />
                <span className="flex-1">
                  <span className="block text-[1.0625rem] font-bold">{m.modules[a.module].name}</span>
                  {!compact && <span className="block text-[0.875rem] text-white/70">{fmt(m.independence.lessons, { done: a.done, total: a.total })}</span>}
                </span>
                <span className={cn('text-[0.9375rem] font-semibold', a.status === 'completed' ? 'text-[#7fd3a8]' : 'text-white/80')}>{m.independence.status[a.status]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      {!compact && <p className="mt-3 text-[0.875rem] text-white/70">{m.independence.note}</p>}
    </section>
  );
}
