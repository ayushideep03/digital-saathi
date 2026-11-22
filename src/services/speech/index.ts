import { WebSpeechRecognizer } from './webSpeech';
import type { SpeechRecognizer } from './types';

/** Swap this for another implementation to change the speech-to-text provider. */
export const recognizer: SpeechRecognizer = new WebSpeechRecognizer();
export { player } from './player';
export type * from './types';
