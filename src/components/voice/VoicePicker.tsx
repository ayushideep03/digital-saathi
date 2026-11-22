import { useEffect, useState } from 'react';
import { Check, Loader2, Square, Volume2 } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { usePreferences } from '@/context/PreferencesContext';
import { useSpeaker } from '@/hooks/useSpeech';
import { langTag } from '@/services/translation';
import { Button } from '@/components/ui/button';
import { Badge, Notice, Panel } from '@/components/ui/misc';
import { cn } from '@/lib/utils';

interface Voice { id: string; name: string; desc: string; gender: string; age: string; accent: string; hindi: boolean; hasPreview: boolean }
interface VoiceList { voices: Voice[]; defaultId: string; credits: { left: number; resetAt: number | null } | null }

/** Lets the learner choose the ElevenLabs voice used for read-aloud. Hidden when ElevenLabs is not set up. */
export function VoicePicker() {
  const { m, f, lang } = useLang();
  const { prefs, update } = usePreferences();
  const { sample, stop, speakingId, status, error } = useSpeaker();
  const [data, setData] = useState<VoiceList | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'off' | 'error'>('loading');

  useEffect(() => {
    let live = true;
    fetch('/api/voices')
      .then(async (res) => {
        if (!live) return;
        if (res.status === 501) { setState('off'); return; }
        if (!res.ok) throw new Error(String(res.status));
        const d = (await res.json()) as VoiceList;
        // Voices that ElevenLabs checked with Hindi first.
        d.voices.sort((a, b) => Number(b.hindi) - Number(a.hindi) || Number(b.id === d.defaultId) - Number(a.id === d.defaultId));
        if (live) { setData(d); setState('ready'); }
      })
      .catch(() => { if (live) setState('error'); });
    return () => { live = false; };
  }, []);

  if (state === 'off') return null;
  const chosen = prefs.voiceId ?? data?.defaultId;
  const out = data?.credits && data.credits.left < 50;
  const resetDate = data?.credits?.resetAt
    ? new Date(data.credits.resetAt).toLocaleDateString(langTag[lang] === 'gbm' ? 'hi' : langTag[lang], { day: 'numeric', month: 'long' })
    : null;
  const genderLabel = (g: string) => (m.settings.genders as Record<string, string>)[g] ?? '';

  return (
    <Panel>
      <p className="font-semibold text-navy">{m.settings.voicePick}</p>
      <p className="mt-1 text-base text-muted">{m.settings.voicePickIntro}</p>

      {out && resetDate && <Notice tone="warning" className="mt-4">{f(m.settings.voiceCreditsOut, { date: resetDate })}</Notice>}

      {state === 'loading' && <p className="mt-4 flex items-center gap-2 text-muted"><Loader2 className="size-4 animate-spin" aria-hidden /> {m.settings.checking}</p>}
      {state === 'error' && <p className="mt-4 text-muted">{m.settings.voiceUnavailable}</p>}

      {data && (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {data.voices.map((v) => {
            const selected = v.id === chosen;
            const sid = `voice-${v.id}`;
            const playing = speakingId === sid;
            const meta = [genderLabel(v.gender), v.accent && v.accent[0].toUpperCase() + v.accent.slice(1)].filter(Boolean).join(' · ');
            return (
              <li key={v.id} className={cn('flex flex-col gap-3 rounded-md border-2 p-4', selected ? 'border-teal bg-teal-50' : 'border-line bg-white')}>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 text-[1.0625rem] font-bold text-navy" dir="ltr">
                    {v.name}
                    {v.id === data.defaultId && <Badge>{m.settings.voiceDefault}</Badge>}
                  </p>
                  {v.desc && <p className="text-base text-ink" dir="ltr">{v.desc}</p>}
                  <p className="text-[0.9375rem] text-muted">{meta}</p>
                  {v.hindi && <Badge tone="teal" className="mt-1">{m.settings.voiceHindi}</Badge>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {v.hasPreview && (
                    <Button type="button" size="sm" variant="secondary" aria-pressed={playing}
                      onClick={() => (playing ? stop() : sample(sid, `/api/voices?preview=${v.id}`))}>
                      {playing && status === 'loading' ? <Loader2 className="size-4 animate-spin" aria-hidden />
                        : playing ? <Square className="size-4 fill-current" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
                      {playing ? m.common.stop : m.settings.voiceSample}
                    </Button>
                  )}
                  <Button type="button" size="sm" variant={selected ? 'teal' : 'ghost'} aria-pressed={selected}
                    onClick={() => update({ voiceId: v.id === data.defaultId ? undefined : v.id })}>
                    {selected ? <><Check className="size-4" aria-hidden /> {m.settings.voiceChosen}</> : m.settings.voiceChoose}
                  </Button>
                </div>
                {error?.id === sid && <p role="alert" className="text-[0.9375rem] font-semibold text-danger">{m.common.audioError}</p>}
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
