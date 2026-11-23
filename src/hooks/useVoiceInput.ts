import { useCallback, useEffect, useRef, useState } from 'react';
import { recognizer, type RecognitionErrorCode } from '@/services/speech';

export type VoiceState = 'idle' | 'starting' | 'listening' | 'error';

/**
 * Speech-to-text state machine. "listening" is only shown after the browser
 * confirms recognition actually started — never before.
 */
export function useVoiceInput(onFinal: (text: string) => void) {
  const [state, setState] = useState<VoiceState>('idle');
  const [interim, setInterim] = useState('');
  const [error, setError] = useState<RecognitionErrorCode | null>(null);
  const cb = useRef(onFinal);
  cb.current = onFinal;

  useEffect(() => () => recognizer.abort(), []);

  /** `auto`: started without a tap. Phones may refuse that; then just wait for a tap instead of showing an error. */
  const start = useCallback((locale: string, auto = false) => {
    setError(null);
    setInterim('');
    if (!recognizer.supported) { setError('not-supported'); setState('error'); return; }
    setState('starting');
    recognizer.start(locale, {
      onStart: () => setState('listening'),
      onInterim: (t) => { setInterim(t); setState((s) => (s === 'starting' ? 'listening' : s)); },
      onResult: (t) => { setInterim(''); setState('idle'); cb.current(t); },
      onError: (code) => {
        if (auto && (code === 'permission-denied' || code === 'generic' || code === 'aborted' || code === 'no-speech')) { setState('idle'); return; }
        setError(code); setState('error');
      },
      onEnd: () => setState((s) => (s === 'error' ? s : 'idle')),
    });
  }, []);

  const stop = useCallback(() => recognizer.stop(), []);
  const cancel = useCallback(() => { recognizer.abort(); setState('idle'); setInterim(''); }, []);

  return { state, interim, error, start, stop, cancel, supported: recognizer.supported };
}
