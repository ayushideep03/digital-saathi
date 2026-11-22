import { useCallback, useEffect, useState } from 'react';
import { synth } from '@/services/speech';
import { speechLocale } from '@/services/translation';
import { usePreferences } from '@/context/PreferencesContext';
import { useLang } from '@/context/LanguageContext';
import type { Lang } from '@/types/content';

/** Text-to-speech with a single shared "currently speaking" id. */
let currentId: string | null = null;
const listeners = new Set<(id: string | null) => void>();
function setCurrent(id: string | null) { currentId = id; listeners.forEach((l) => l(id)); }

export function useSpeaker() {
  const { prefs } = usePreferences();
  const { lang } = useLang();
  const [speakingId, setSpeakingId] = useState<string | null>(currentId);
  const [, force] = useState(0);

  useEffect(() => {
    listeners.add(setSpeakingId);
    // Re-render when voices finish loading so hasVoice() becomes accurate.
    const onVoices = () => force((n) => n + 1);
    if (synth.supported) window.speechSynthesis.addEventListener?.('voiceschanged', onVoices);
    return () => {
      listeners.delete(setSpeakingId);
      if (synth.supported) window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
    };
  }, []);

  const speak = useCallback((id: string, text: string, l: Lang = lang) => {
    synth.speak(text, {
      locale: speechLocale[l],
      rate: prefs.voiceRate === 'slow' ? 0.8 : 0.95,
      onStart: () => setCurrent(id),
      onEnd: () => { if (currentId === id) setCurrent(null); },
    });
    setCurrent(id);
  }, [lang, prefs.voiceRate]);

  const stop = useCallback(() => { synth.stop(); setCurrent(null); }, []);

  return {
    supported: synth.supported,
    hasVoice: (l: Lang = lang) => synth.hasVoice(speechLocale[l]),
    speakingId,
    speak,
    stop,
    toggle: (id: string, text: string, l?: Lang) => (currentId === id ? stop() : speak(id, text, l)),
  };
}
