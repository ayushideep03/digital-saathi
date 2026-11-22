/**
 * Offline / demo answer engine: matches a question against the built-in,
 * human-written knowledge base. Used when the AI is not configured, when the
 * device is offline, or when the AI request fails. Answers are always labelled.
 */
import { knowledgeBase } from '../../content/knowledge.js';
import type { Lang } from '../../types/content.js';
import type { AssistantAnswer } from './types.js';

function normalise(s: string) {
  return ' ' + s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{M}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ') + ' ';
}

export function matchKnowledge(question: string, lang: Lang): AssistantAnswer {
  const q = normalise(question);
  let best: { score: number; idx: number } = { score: 0, idx: -1 };
  knowledgeBase.forEach((entry, idx) => {
    let score = 0;
    for (const kw of entry.keywords) {
      const k = normalise(kw).trim();
      if (!k) continue;
      // Whole-word match scores higher than a partial match; longer phrases count more.
      if (q.includes(' ' + k + ' ')) score += 2 + k.split(' ').length;
      else if (k.length >= 4 && q.includes(k)) score += 1;
    }
    if (score > best.score) best = { score, idx };
  });

  if (best.idx < 0 || best.score < 2) {
    return { source: 'guide', language: lang, needsClarification: true, intro: '', steps: [], noMatch: true };
  }
  const e = knowledgeBase[best.idx];
  return {
    source: 'guide',
    language: lang,
    needsClarification: false,
    intro: e.answer[lang],
    steps: (e.steps ?? []).map((s) => s[lang]),
    safetyNote: e.safetyNote?.[lang],
    relatedLessonId: e.relatedLessonId,
  };
}
