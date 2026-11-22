import { afterEach, describe, expect, it, vi } from 'vitest';
import { WebSpeechRecognizer } from './webSpeech';

/** Fake recogniser that behaves like iPhone Safari: interim results only, never final. */
class FakeRec {
  static last: FakeRec;
  lang = ''; interimResults = false; continuous = false; maxAlternatives = 1;
  onstart: (() => void) | null = null;
  onresult: ((e: unknown) => void) | null = null;
  onerror: ((e: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;
  constructor() { FakeRec.last = this; }
  start() { this.onstart?.(); }
  stop() { this.onend?.(); }
  abort() { this.onend?.(); }
  say(...parts: string[]) {
    const results = parts.map((t) => Object.assign([{ transcript: t }], { isFinal: false }));
    this.onresult?.({ resultIndex: 0, results });
  }
}

function setup() {
  vi.useFakeTimers();
  vi.stubGlobal('window', { webkitSpeechRecognition: FakeRec });
  const h = { onResult: vi.fn(), onError: vi.fn(), onInterim: vi.fn(), onStart: vi.fn(), onEnd: vi.fn() };
  const r = new WebSpeechRecognizer();
  r.start('hi-IN', h);
  return { r, h, rec: FakeRec.last };
}

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe('speech recognition on iPhone-like browsers', () => {
  it('submits the heard words when results never become final', () => {
    const { h, rec } = setup();
    rec.say('मुझे व्हाट्सऐप पर');
    rec.say('मुझे व्हाट्सऐप पर मेसेज भेजना है');
    vi.advanceTimersByTime(1700); // pause in speech → stops by itself
    expect(h.onResult).toHaveBeenCalledWith('मुझे व्हाट्सऐप पर मेसेज भेजना है');
    expect(h.onError).not.toHaveBeenCalled();
  });

  it('submits when the person taps stop', () => {
    const { r, h, rec } = setup();
    rec.say('how to send a photo');
    r.stop();
    expect(h.onResult).toHaveBeenCalledWith('how to send a photo');
  });

  it('ignores a no-speech error after words were heard', () => {
    const { h, rec } = setup();
    rec.say('UPI kaise use karein');
    rec.onerror?.({ error: 'no-speech' });
    rec.onend?.();
    expect(h.onResult).toHaveBeenCalledWith('UPI kaise use karein');
    expect(h.onError).not.toHaveBeenCalled();
  });

  it('reports no-speech when nothing was heard', () => {
    const { h, rec } = setup();
    rec.onend?.();
    expect(h.onError).toHaveBeenCalledWith('no-speech');
  });

  it('does not submit after cancel', () => {
    const { r, h, rec } = setup();
    rec.say('half a sentence');
    r.abort();
    expect(h.onResult).not.toHaveBeenCalled();
  });
});
