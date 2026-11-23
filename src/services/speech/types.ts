/**
 * Speech service abstraction. The default implementation uses the browser's
 * Web Speech API; a cloud implementation (e.g. Google Speech-to-Text or
 * Bhashini) can be added later by implementing these interfaces.
 */
export type RecognitionErrorCode = 'not-supported' | 'permission-denied' | 'no-speech' | 'network' | 'audio-capture' | 'aborted' | 'generic';

export interface RecognitionHandlers {
  onStart?: () => void;
  onInterim?: (text: string) => void;
  onResult: (text: string) => void;
  onError: (code: RecognitionErrorCode) => void;
  onEnd?: () => void;
}

export interface SpeechRecognizer {
  readonly supported: boolean;
  start(locale: string, handlers: RecognitionHandlers): void;
  stop(): void;
  abort(): void;
}

/** 'tap-again': the phone blocked its voice because it started after a wait; a new tap works. */
export type SpeakErrorCode = 'not-supported' | 'no-voice' | 'failed' | 'tap-again';

export interface SpeakOptions {
  locale: string;
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (code: SpeakErrorCode) => void;
}

export interface SpeechSynth {
  readonly supported: boolean;
  /** True when the device has a voice for the given BCP-47 locale. */
  hasVoice(locale: string): boolean;
  speak(text: string, opts: SpeakOptions): void;
  stop(): void;
}
