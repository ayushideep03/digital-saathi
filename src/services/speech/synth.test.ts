import { afterEach, describe, expect, it, vi } from 'vitest';
import { WebSpeechSynth } from './webSpeech';

/** Fake speech engine: speaks each utterance after 100 ms; can interrupt one sentence once. */
function fakeEngine(interruptText?: string) {
  const spoken: string[] = [];
  let interrupted = false;
  const synth = {
    speaking: false, pending: false, paused: false,
    getVoices: () => [{ lang: 'hi-IN', name: 'Lekha' }],
    addEventListener: () => {}, removeEventListener: () => {},
    cancel: vi.fn(), resume: vi.fn(),
    speak(u: { text: string; onstart?: () => void; onend?: () => void; onerror?: (e: { error: string }) => void }) {
      spoken.push(u.text);
      synth.speaking = true;
      setTimeout(() => {
        u.onstart?.();
        if (u.text === interruptText && !interrupted) {
          interrupted = true;
          synth.speaking = false;
          u.onerror?.({ error: 'interrupted' }); // what iPhone does on some scrolls/touches
          return;
        }
        setTimeout(() => { synth.speaking = false; u.onend?.(); }, 100);
      }, 10);
    },
  };
  class Utterance { text: string; lang = ''; rate = 1; voice: unknown; onstart?: () => void; onend?: () => void; onerror?: (e: { error: string }) => void; constructor(t: string) { this.text = t; } }
  vi.stubGlobal('window', { speechSynthesis: synth });
  vi.stubGlobal('SpeechSynthesisUtterance', Utterance);
  return { spoken };
}

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe('device voice', () => {
  it('repeats a sentence that the phone interrupted and finishes reading', async () => {
    vi.useFakeTimers();
    const { spoken } = fakeEngine('दूसरा वाक्य।');
    const onEnd = vi.fn(); const onError = vi.fn();
    new WebSpeechSynth().speak('पहला वाक्य। दूसरा वाक्य। तीसरा वाक्य।', { locale: 'hi-IN', onEnd, onError });
    await vi.advanceTimersByTimeAsync(3000);
    expect(spoken).toEqual(['पहला वाक्य।', 'दूसरा वाक्य।', 'दूसरा वाक्य।', 'तीसरा वाक्य।']);
    expect(onEnd).toHaveBeenCalledOnce();
    expect(onError).not.toHaveBeenCalled();
  });

  it('stops when the user stops it', async () => {
    vi.useFakeTimers();
    const { spoken } = fakeEngine();
    const onEnd = vi.fn();
    const s = new WebSpeechSynth();
    s.speak('पहला वाक्य। दूसरा वाक्य।', { locale: 'hi-IN', onEnd });
    await vi.advanceTimersByTimeAsync(50);
    s.stop();
    await vi.advanceTimersByTimeAsync(3000);
    expect(spoken).toEqual(['पहला वाक्य।']);
    expect(onEnd).not.toHaveBeenCalled();
  });
});
