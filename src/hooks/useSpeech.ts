import { useCallback, useEffect, useState } from 'react';
import { player, type PlayerState } from '@/services/speech/player';
import { usePreferences } from '@/context/PreferencesContext';
import { useLang } from '@/context/LanguageContext';
import type { Lang } from '@/types/content';
import { DEFAULT_ELEVEN_VOICE, geminiVoiceGender } from '@/services/speech/geminiVoices';

/** Read-aloud controls bound to the shared player. */
export function useSpeaker() {
  const { prefs } = usePreferences();
  const { lang } = useLang();
  const [state, setState] = useState<PlayerState>(player.state);

  useEffect(() => player.subscribe(setState), []);

  const speak = useCallback((id: string, text: string, l: Lang = lang) => {
    void player.play(id, text, l, prefs.voiceRate === 'slow', { eleven: prefs.voiceId ?? DEFAULT_ELEVEN_VOICE[geminiVoiceGender(prefs.geminiVoice)], gemini: prefs.geminiVoice });
  }, [lang, prefs.voiceRate, prefs.voiceId, prefs.geminiVoice]);
  const stop = useCallback(() => player.stop(), []);
  const sample = useCallback((id: string, url: string) => { void player.sample(id, url); }, []);

  return {
    supported: player.supported,
    hasVoice: (l: Lang = lang) => player.canSpeak(l),
    speakingId: state.status === 'idle' ? null : state.id,
    status: state.status,
    error: state.error,
    engine: state.engine,
    /** Id of the last reading that finished on its own (not stopped). */
    finishedId: state.finishedId ?? null,
    speak,
    stop,
    sample,
    toggle: (id: string, text: string, l?: Lang) => (state.id === id && state.status !== 'idle' ? stop() : speak(id, text, l)),
  };
}
