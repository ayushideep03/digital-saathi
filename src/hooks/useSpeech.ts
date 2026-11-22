import { useCallback, useEffect, useState } from 'react';
import { player, type PlayerState } from '@/services/speech/player';
import { usePreferences } from '@/context/PreferencesContext';
import { useLang } from '@/context/LanguageContext';
import type { Lang } from '@/types/content';

/** Read-aloud controls bound to the shared player. */
export function useSpeaker() {
  const { prefs } = usePreferences();
  const { lang } = useLang();
  const [state, setState] = useState<PlayerState>(player.state);

  useEffect(() => player.subscribe(setState), []);

  const speak = useCallback((id: string, text: string, l: Lang = lang) => {
    void player.play(id, text, l, prefs.voiceRate === 'slow');
  }, [lang, prefs.voiceRate]);
  const stop = useCallback(() => player.stop(), []);

  return {
    supported: player.supported,
    hasVoice: (l: Lang = lang) => player.canSpeak(l),
    speakingId: state.status === 'idle' ? null : state.id,
    status: state.status,
    error: state.error,
    engine: state.engine,
    speak,
    stop,
    toggle: (id: string, text: string, l?: Lang) => (state.id === id && state.status !== 'idle' ? stop() : speak(id, text, l)),
  };
}
