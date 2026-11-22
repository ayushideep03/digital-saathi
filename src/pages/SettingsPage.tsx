import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CircleSlash, Loader2, RotateCcw, Volume2 } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { usePreferences } from '@/context/PreferencesContext';
import { useAuth } from '@/context/AuthContext';
import { useSpeaker } from '@/hooks/useSpeech';
import { useOfflineReady } from '@/hooks/useOfflineReady';
import { store, isDemoMode } from '@/services/data';
import { fetchHealth } from '@/services/ai/assistantClient';
import type { Role } from '@/services/data/types';
import { LanguageOptions } from '@/components/layout/LanguageSwitcher';
import { TextSizeOptions, ToggleRow } from '@/components/layout/DisplaySettings';
import { Button } from '@/components/ui/button';
import { VoicePicker } from '@/components/voice/VoicePicker';
import { ChoiceGroup, Notice, PageHeader, Panel, SectionTitle } from '@/components/ui/misc';

function Status({ ok, label, m }: { ok: boolean | null; label: string; m: ReturnType<typeof useLang>['m'] }) {
  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <span className="font-semibold text-navy">{label}</span>
      {ok === null ? <span className="flex items-center gap-2 text-muted"><Loader2 className="size-4 animate-spin" aria-hidden /> {m.settings.checking}</span>
        : ok ? <span className="flex items-center gap-2 font-semibold text-success"><CheckCircle2 className="size-5" aria-hidden /> {m.settings.connected}</span>
        : <span className="flex items-center gap-2 text-muted"><CircleSlash className="size-5" aria-hidden /> {m.settings.notConnected}</span>}
    </div>
  );
}

export default function SettingsPage() {
  const { m, f } = useLang();
  const { prefs, update } = usePreferences();
  const { role, setDemoRole, isDemo, displayName, signOut } = useAuth();
  const { speak, supported } = useSpeaker();
  const offline = useOfflineReady();
  const [ai, setAi] = useState<boolean | null>(null);
  const [resetDone, setResetDone] = useState(false);

  useEffect(() => { fetchHealth().then((h) => setAi(!!h?.ai)); }, []);

  return (
    <div className="max-w-3xl">
      <PageHeader title={m.settings.title} />

      <div className="space-y-10">
        <section aria-labelledby="s-lang">
          <SectionTitle id="s-lang">{m.settings.language}</SectionTitle>
          <LanguageOptions />
          <p className="mt-3 text-base text-muted">{m.settings.languageNote}</p>
        </section>

        <section aria-labelledby="s-display">
          <SectionTitle id="s-display">{m.nav.accessibility}</SectionTitle>
          <Panel>
            <p className="mb-2 font-semibold text-navy">{m.settings.textSize}</p>
            <TextSizeOptions />
            <p className="mt-3 rounded-md bg-ivory p-3 text-muted">{m.settings.preview}</p>
            <div className="mt-2 divide-y divide-line">
              <ToggleRow id="s-contrast" label={m.settings.contrast} desc={m.settings.contrastDesc} checked={prefs.highContrast} onChange={(v) => update({ highContrast: v })} />
              <ToggleRow id="s-motion" label={m.settings.motion} desc={m.settings.motionDesc} checked={prefs.reduceMotion} onChange={(v) => update({ reduceMotion: v })} />
              <ToggleRow id="s-autoread" label={m.settings.autoRead} checked={prefs.autoRead} onChange={(v) => update({ autoRead: v })} />
            </div>
            <div className="mt-4">
              <ChoiceGroup name="rate" legend={m.settings.voiceRate} value={prefs.voiceRate} onChange={(v) => update({ voiceRate: v })} columns={2}
                options={(['slow', 'normal'] as const).map((r) => ({ value: r, label: m.settings.rates[r] }))} />
              {supported && <Button variant="secondary" size="sm" className="mt-3" onClick={() => speak('test', m.settings.voiceTest)}><Volume2 className="size-4" aria-hidden /> {m.settings.testVoice}</Button>}
            </div>
          </Panel>
          <div className="mt-4"><VoicePicker /></div>
        </section>

        {isDemo && (
          <section aria-labelledby="s-demo">
            <SectionTitle id="s-demo">{m.settings.demoTitle}</SectionTitle>
            <Panel className="space-y-4">
              <Notice tone="warning">{m.settings.demoDesc}</Notice>
              <ChoiceGroup name="role" legend={m.settings.roleLabel} value={role} onChange={(r: Role) => setDemoRole(r)} columns={3}
                options={(['learner', 'volunteer', 'admin'] as const).map((r) => ({ value: r, label: m.settings.roles[r] }))} />
              <p className="text-base text-muted">{m.settings.roleNote}</p>
              <div className="flex flex-wrap gap-3">
                {role === 'volunteer' && <Button asChild size="sm"><Link to="/volunteer">{m.nav.volunteer}</Link></Button>}
                {role === 'admin' && <Button asChild size="sm"><Link to="/admin">{m.nav.admin}</Link></Button>}
                <Button variant="ghost" size="sm" onClick={async () => { await store.reset?.(); setResetDone(true); }}><RotateCcw className="size-4" aria-hidden /> {m.settings.resetDemo}</Button>
              </div>
              {resetDone && <p role="status" className="font-semibold text-success">{m.settings.resetDone}</p>}
            </Panel>
          </section>
        )}

        {!isDemo && (
          <section aria-labelledby="s-account">
            <SectionTitle id="s-account">{m.settings.accountTitle}</SectionTitle>
            <Panel className="flex flex-wrap items-center justify-between gap-3">
              {role !== 'learner' && displayName ? (
                <>
                  <span>{f(m.settings.signedInAs, { name: displayName })} · {m.settings.roles[role]}</span>
                  <Button variant="secondary" size="sm" onClick={signOut}>{m.common.signOut}</Button>
                </>
              ) : (
                <Button asChild variant="secondary" size="sm"><Link to="/staff-login">{m.settings.staffSignIn}</Link></Button>
              )}
            </Panel>
          </section>
        )}

        <section aria-labelledby="s-conn">
          <SectionTitle id="s-conn">{m.settings.connectionTitle}</SectionTitle>
          <Panel className="divide-y divide-line py-2">
            <Status ok={ai} label={m.settings.aiStatus} m={m} />
            <Status ok={!isDemoMode} label={m.settings.dbStatus} m={m} />
            <Status ok={offline} label={m.settings.offlineTitle} m={m} />
          </Panel>
          <p className="mt-3"><Link to="/privacy" className="font-semibold text-teal underline underline-offset-4">{m.nav.privacy}</Link></p>
        </section>
      </div>
    </div>
  );
}
