import type { HTMLAttributes, ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Page heading block used at the top of every page. */
export function PageHeader({ eyebrow, title, desc, children }: { eyebrow?: string; title: string; desc?: string; children?: ReactNode }) {
  return (
    <header className="mb-8">
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h1 className="text-[1.875rem] font-extrabold sm:text-[2.125rem]">{title}</h1>
      {desc && <p className="mt-3 max-w-2xl text-[1.125rem] text-muted">{desc}</p>}
      {children}
    </header>
  );
}

export function SectionTitle({ children, id, action }: { children: ReactNode; id?: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <h2 id={id} className="text-[1.375rem] font-bold sm:text-[1.5rem]">{children}</h2>
      {action}
    </div>
  );
}

export function Panel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-lg border border-line bg-white p-5 sm:p-6', className)} {...props} />;
}

type Tone = 'info' | 'warning' | 'danger' | 'success' | 'neutral';
const toneStyles: Record<Tone, string> = {
  info: 'bg-softblue text-navy border-navy/15',
  warning: 'bg-amber-50 text-[#6b4510] border-amber/30',
  danger: 'bg-danger-50 text-[#7a2b2b] border-danger/30',
  success: 'bg-success-50 text-[#1c5a40] border-success/30',
  neutral: 'bg-sand text-ink border-line',
};
const toneIcon = { info: Info, warning: AlertTriangle, danger: ShieldAlert, success: CheckCircle2, neutral: Info };

export function Notice({ tone = 'info', title, children, className, role }: { tone?: Tone; title?: string; children?: ReactNode; className?: string; role?: string }) {
  const Icon = toneIcon[tone];
  return (
    <div role={role} className={cn('flex gap-3 rounded-md border p-4 text-base', toneStyles[tone], className)}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div className="min-w-0">
        {title && <p className="font-bold">{title}</p>}
        {children && <div className={cn(title && 'mt-1')}>{children}</div>}
      </div>
    </div>
  );
}

export function Badge({ tone = 'neutral', children, className }: { tone?: Tone | 'teal' | 'navy'; children: ReactNode; className?: string }) {
  const styles: Record<string, string> = {
    neutral: 'bg-sand text-ink',
    info: 'bg-softblue text-navy',
    teal: 'bg-teal-50 text-teal-700',
    navy: 'bg-navy text-white',
    warning: 'bg-amber-50 text-[#6b4510]',
    danger: 'bg-danger-50 text-[#7a2b2b]',
    success: 'bg-success-50 text-[#1c5a40]',
  };
  return <span className={cn('inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-[0.9375rem] font-semibold', styles[tone], className)}>{children}</span>;
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label} className="h-2 w-full overflow-hidden rounded-full bg-sand">
      <div className="h-full rounded-full bg-teal transition-[width]" style={{ width: `${v}%` }} />
    </div>
  );
}

export function Field({ label, hint, error, children, htmlFor, optional }: { label: string; hint?: string; error?: string; children: ReactNode; htmlFor: string; optional?: string }) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block font-semibold text-navy">
        {label} {optional && <span className="font-normal text-muted">({optional})</span>}
      </label>
      {hint && <p id={`${htmlFor}-hint`} className="text-base text-muted">{hint}</p>}
      {children}
      {error && <p id={`${htmlFor}-error`} role="alert" className="text-base font-semibold text-danger">{error}</p>}
    </div>
  );
}

export const inputClass =
  'w-full rounded-md border border-sand-300 bg-white px-4 py-3 text-[1.125rem] text-ink placeholder:text-muted/70 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30 aria-[invalid=true]:border-danger';

/** Large selectable option (radio-style) with a visible label. */
export function ChoiceGroup<T extends string>({ name, value, onChange, options, legend, columns = 1 }: {
  name: string; value: T | ''; onChange: (v: T) => void; options: { value: T; label: string; desc?: string }[]; legend: string; columns?: 1 | 2 | 3;
}) {
  return (
    <fieldset>
      <legend className="mb-2 font-semibold text-navy">{legend}</legend>
      <div className={cn('grid gap-2', columns === 2 && 'sm:grid-cols-2', columns === 3 && 'sm:grid-cols-3')}>
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              'flex min-h-12 cursor-pointer items-start gap-3 rounded-md border bg-white px-4 py-3 transition-colors',
              value === o.value ? 'border-teal bg-teal-50 ring-1 ring-teal' : 'border-sand-300 hover:border-navy/40',
            )}
          >
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="mt-1.5 size-5 accent-teal" />
            <span>
              <span className="block font-semibold">{o.label}</span>
              {o.desc && <span className="block text-base text-muted">{o.desc}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
