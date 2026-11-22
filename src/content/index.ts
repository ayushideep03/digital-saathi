import type { Lesson, ModuleId, SkillId } from '@/types/content';
import { smartphoneLessons } from './lessons/smartphone';
import { whatsappLessons } from './lessons/whatsapp';
import { paymentLessons } from './lessons/payments';
import { governmentLessons } from './lessons/government';
import { safetyLessons } from './lessons/safety';
import { everydayLessons } from './lessons/everyday';

export const MODULE_ORDER: ModuleId[] = ['smartphone', 'whatsapp', 'payments', 'government', 'safety', 'everyday'];

export const lessonsByModule: Record<ModuleId, Lesson[]> = {
  smartphone: smartphoneLessons,
  whatsapp: whatsappLessons,
  payments: paymentLessons,
  government: governmentLessons,
  safety: safetyLessons,
  everyday: everydayLessons,
};

export const allLessons: Lesson[] = MODULE_ORDER.flatMap((m) => lessonsByModule[m]);

const byId = new Map(allLessons.map((l) => [l.id, l]));
export const getLesson = (id: string) => byId.get(id);

export function nextLessonAfter(id: string): Lesson | undefined {
  const l = byId.get(id);
  if (!l) return undefined;
  const list = lessonsByModule[l.moduleId];
  return list[list.indexOf(l) + 1];
}

/** Practical skills tracked by the Digital Independence Tracker, in display order. */
export const SKILLS: SkillId[] = [
  'whatsapp-photo', 'video-call', 'save-contact', 'wifi-connect',
  'upi-safety', 'spot-links', 'official-website', 'report-fraud',
];

/** First lesson that teaches each skill. */
export function lessonForSkill(skill: SkillId): Lesson | undefined {
  return allLessons.find((l) => l.skillId === skill);
}
