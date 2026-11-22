import { ALargeSmall } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { useLang } from '@/context/LanguageContext';
import { usePreferences, type TextSize } from '@/context/PreferencesContext';
import { cn } from '@/lib/utils';

const SIZES: TextSize[] = ['normal', 'large', 'larger', 'largest'];

export function TextSizeOptions() {
  const { m } = useLang();
  const { prefs, update } = usePreferences();
  return (
    <div role="radiogroup" aria-label={m.settings.textSize} className="grid grid-cols-4 gap-2">
      {SIZES.map((s, i) => (
        <button
          key={s}
          role="radio"
          aria-checked={prefs.textSize === s}
          onClick={() => update({ textSize: s })}
          className={cn(
            'flex min-h-16 flex-col items-center justify-center rounded-md border px-1 py-2 font-bold text-navy',
            prefs.textSize === s ? 'border-teal bg-teal-50 ring-1 ring-teal' : 'border-sand-300 bg-white hover:border-navy/40',
          )}
        >
          <span aria-hidden style={{ fontSize: `${1 + i * 0.25}rem` }}>A</span>
          <span className="text-[0.8125rem] font-semibold">{m.settings.sizes[s]}</span>
        </button>
      ))}
    </div>
  );
}

export function ToggleRow({ id, label, desc, checked, onChange }: { id: string; label: string; desc?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <label htmlFor={id} className="cursor-pointer">
        <span className="block font-semibold text-navy">{label}</span>
        {desc && <span className="block text-base text-muted">{desc}</span>}
      </label>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

export function DisplaySettings() {
  const { m } = useLang();
  const { prefs, update } = usePreferences();
  return (
    <Dialog>
      <DialogTrigger className="inline-flex size-12 items-center justify-center rounded-md border border-line bg-white text-navy hover:bg-softblue" aria-label={m.nav.accessibility}>
        <ALargeSmall className="size-6" aria-hidden />
      </DialogTrigger>
      <DialogContent title={m.nav.accessibility} closeLabel={m.common.close}>
        <p className="mb-2 font-semibold text-navy">{m.settings.textSize}</p>
        <TextSizeOptions />
        <p className="mt-3 rounded-md bg-ivory p-3 text-muted">{m.settings.preview}</p>
        <div className="mt-4 divide-y divide-line">
          <ToggleRow id="dlg-contrast" label={m.settings.contrast} desc={m.settings.contrastDesc} checked={prefs.highContrast} onChange={(v) => update({ highContrast: v })} />
          <ToggleRow id="dlg-motion" label={m.settings.motion} desc={m.settings.motionDesc} checked={prefs.reduceMotion} onChange={(v) => update({ reduceMotion: v })} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
