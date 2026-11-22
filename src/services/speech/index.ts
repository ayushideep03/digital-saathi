import { WebSpeechRecognizer, WebSpeechSynth } from './webSpeech';
import type { SpeechRecognizer, SpeechSynth } from './types';

/** Swap these for another implementation to change speech providers. */
export const recognizer: SpeechRecognizer = new WebSpeechRecognizer();
export const synth: SpeechSynth = new WebSpeechSynth();
export type * from './types';
