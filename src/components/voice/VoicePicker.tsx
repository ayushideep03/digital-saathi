import { useEffect, useState } from 'react';
import { Check, ChevronDown, Loader2, Square, Volume2 } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { usePreferences } from '@/context/PreferencesContext';
import { useSpeaker } from '@/hooks/useSpeech';
import { player } from '@/services/speech/player';
import { DEFAULT_ELEVEN_VOICE, DEFAULT_GEMINI_VOICE, GEMINI_VOICES, geminiVoiceGender, type VoiceGender } from '@/services/speech/geminiVoices';
import { langTag } from '@/services/translation';
import { Button } from '@/components/ui/button';
import { Badge, Notice, Panel } from '@/components/ui/misc';
import { cn } from '@/lib/utils';

interface ElevenVoice { id: string; name: string; desc: string; gender: string; age: string; accent: string; hindi: boolean; hasPreview: boolean }
interface ElevenList { voices: ElevenVoice[]; defaultId: string; credits: { left: number; resetAt: number | null } | null }

/** Pre-recorded samples shipped with the app (do not use the daily voice allowance). */
const STATIC_SAMPLES = new Set(['Sulafat', 'Achernar', 'Vindemiatrix']);

/** One voice option: name, description, "hear sample" and "use this voice". */
function VoiceCard({ id, title, desc, meta, badge, selected, onChoose, onSample }: {
  id: string; title: string; desc?: string; meta?: string; badge?: string; selected: boolean; onChoose: () => void; onSample?: () => void;
}) {
  const { m } = useLang();
  const { speakingId, status, error, stop } = useSpeaker();
  const sid = `voice-${id}`;
  const playing = speakingId === sid;
  return (
    <li className={cn('flex flex-col gap-3 rounded-md border-2 p-4', selected ? 'border-teal bg-teal-50' : 'border-line bg-white')}>
      <div className="min-w-0">
        <p className="text-[1.0625rem] font-bold text-navy">{title}</p>
        {desc && <p className="text-base text-ink" dir="ltr">{desc}</p>}
        {meta && <p className="text-[0.9375rem] text-muted">{meta}</p>}
        {badge && <Badge tone="teal" className="mt-1">{badge}</Badge>}
      </div>
      <div className="flex flex-wrap gap-2">
        {onSample && (
          <Button type="button" size="sm" variant="secondary" aria-pressed={playing} onClick={() => (playing ? stop() : onSample())}>
            {playing && status === 'loading' ? <Loader2 className="size-4 animate-spin" aria-hidden />
              : playing ? <Square className="size-4 fill-current" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
            {playing ? m.common.stop : m.settings.voiceSample}
          </Button>
        )}
        <Button type="button" size="sm" variant={selected ? 'teal' : 'ghost'} aria-pressed={selected} onClick={onChoose}>
          {selected ? <><Check className="size-4" aria-hidden /> {m.settings.voiceChosen}</> : m.settings.voiceChoose}
        </Button>
      </div>
      {error?.id === sid && (
        <p role="alert" className="text-[0.9375rem] font-semibold text-danger">
          {error.code === 'tap-again' ? m.common.tapAgain : m.common.audioError}
        </p>
      )}
    </li>
  );
}

/** Lets the learner choose the voice used for read-aloud (Gemini voices, plus ElevenLabs when set up). */
export function VoicePicker() {
  const { m, f, lang } = useLang();
  const { prefs, update } = usePreferences();
  const [eleven, setEleven] = useState<ElevenList | null>(null);
  const [elevenState, setElevenState] = useState<'loading' | 'ready' | 'off' | 'error'>('loading');

  useEffect(() => {
    let live = true;
    fetch('/api/voices')
      .then(async (res) => {
        if (!live) return;
        if (res.status === 501) { setElevenState('off'); return; }
        if (!res.ok) throw new Error(String(res.status));
        const d = (await res.json()) as ElevenList;
        d.voices.sort((a, b) => Number(b.hindi) - Number(a.hindi));
        if (live) { setEleven(d); setElevenState('ready'); }
      })
      .catch(() => { if (live) setElevenState('error'); });
    return () => { live = false; };
  }, []);

  const gemini = prefs.geminiVoice ?? DEFAULT_GEMINI_VOICE;
  const gender = geminiVoiceGender(gemini);
  const chosenEleven = prefs.voiceId ?? DEFAULT_ELEVEN_VOICE[gender];
  const genderLabel = (g: string) => (m.settings.genders as Record<string, string>)[g] ?? '';

  const chooseGemini = (id: string) => {
    const g = geminiVoiceGender(id);
    // Switching between female and male also switches the ElevenLabs voice to match.
    update({ geminiVoice: id === DEFAULT_GEMINI_VOICE ? undefined : id, ...(g !== gender ? { voiceId: undefined } : {}) });
  };
  const sampleGemini = (id: string, g: VoiceGender) => {
    if (STATIC_SAMPLES.has(id)) void player.sample(`voice-${id}`, `/voices/${id}.m4a`);
    else void player.play(`voice-${id}`, m.settings.sampleText[g], lang, false, { gemini: id, geminiOnly: true });
  };

  const out = eleven?.credits && eleven.credits.left < 50;
  const resetDate = eleven?.credits?.resetAt
    ? new Date(eleven.credits.resetAt).toLocaleDateString(langTag[lang] === 'gbm' ? 'hi' : langTag[lang], { day: 'numeric', month: 'long' })
    : null;
  const elevenForGender = eleven?.voices.filter((v) => v.gender === gender) ?? [];

  return (
    <Panel>
      <p className="font-semibold text-navy">{m.settings.voicePick}</p>
      <p className="mt-1 text-base text-muted">{m.settings.voicePickIntro}</p>

      {(['female', 'male'] as const).map((g) => (
        <div key={g} className="mt-5">
          <p className="mb-2 font-bold text-ink">{g === 'female' ? m.settings.voiceFemale : m.settings.voiceMale}</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {GEMINI_VOICES.filter((v) => v.gender === g).map((v) => (
              <VoiceCard
                key={v.id}
                id={v.id}
                title={m.settings.voiceStyles[v.style]}
                meta={`${v.id}${v.id === DEFAULT_GEMINI_VOICE ? ` · ${m.settings.voiceDefault}` : ''}`}
                selected={v.id === gemini}
                onChoose={() => chooseGemini(v.id)}
                onSample={() => sampleGemini(v.id, g)}
              />
            ))}
          </ul>
        </div>
      ))}

      {elevenState !== 'off' && (
        <details className="group mt-6 rounded-md border border-line">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold text-navy">
            {m.settings.elevenTitle}
            <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="border-t border-line p-4">
            <p className="text-base text-muted">{m.settings.elevenNote}</p>
            {out && resetDate && <Notice tone="warning" className="mt-3">{f(m.settings.voiceCreditsOut, { date: resetDate })}</Notice>}
            {elevenState === 'loading' && <p className="mt-3 flex items-center gap-2 text-muted"><Loader2 className="size-4 animate-spin" aria-hidden /> {m.settings.checking}</p>}
            {elevenState === 'error' && <p className="mt-3 text-muted">{m.settings.voiceUnavailable}</p>}
            {eleven && (
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {elevenForGender.map((v) => (
                  <VoiceCard
                    key={v.id}
                    id={v.id}
                    title={v.name}
                    desc={v.desc}
                    meta={[genderLabel(v.gender), v.accent && v.accent[0].toUpperCase() + v.accent.slice(1), v.id === DEFAULT_ELEVEN_VOICE[gender] ? m.settings.voiceDefault : ''].filter(Boolean).join(' · ')}
                    badge={v.hindi ? m.settings.voiceHindi : undefined}
                    selected={v.id === chosenEleven}
                    onChoose={() => update({ voiceId: v.id === DEFAULT_ELEVEN_VOICE[gender] ? undefined : v.id })}
                    onSample={v.hasPreview ? () => void player.sample(`voice-${v.id}`, `/api/voices?preview=${v.id}`) : undefined}
                  />
                ))}
              </ul>
            )}
          </div>
        </details>
      )}
    </Panel>
  );
}
