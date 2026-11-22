/** Lesson ids and English titles, given to the AI so it can link a related lesson. */
import { smartphoneLessons } from '../src/content/lessons/smartphone.js';
import { whatsappLessons } from '../src/content/lessons/whatsapp.js';
import { paymentLessons } from '../src/content/lessons/payments.js';
import { governmentLessons } from '../src/content/lessons/government.js';
import { safetyLessons } from '../src/content/lessons/safety.js';
import { everydayLessons } from '../src/content/lessons/everyday.js';

const all = [...smartphoneLessons, ...whatsappLessons, ...paymentLessons, ...governmentLessons, ...safetyLessons, ...everydayLessons];
export const lessonIds = new Set(all.map((l) => l.id));
export const lessonCatalogText = all.map((l) => `${l.id}: ${l.title.en}`).join('\n');
