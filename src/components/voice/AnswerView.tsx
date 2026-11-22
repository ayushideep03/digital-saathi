import { Link } from 'react-router-dom';
import { BookOpen, Info, Sparkles, WifiOff } from 'lucide-react';
import type { AssistantResult } from '@/services/ai/assistantClient';
import { useLang } from '@/context/LanguageContext';
import { getLesson } from '@/content';
import { Notice } from '@/components/ui/misc';
import { ListenButton } from './ListenButton';
import { langProps } from '@/services/translation';

export function answerSpeechText(a: AssistantResult): string {
  return [a.intro, ...a.steps.map((s, i) => `${i + 1}. ${s}`), a.safetyNote ?? ''].filter(Boolean).join('\n');
}

/** Structured assistant answer: source label, intro, numbered steps, safety note. */
export function AnswerView({ answer, id }: { answer: AssistantResult; id: string }) {
  const { m, tl } = useLang();
  const lesson = answer.relatedLessonId ? getLesson(answer.relatedLessonId) : undefined;
  const intro = answer.noMatch ? m.assistant.noAnswer : answer.intro;
  const speech = answer.noMatch ? m.assistant.noAnswer : answerSpeechText(answer);

  const sourceLabel = answer.offline
    ? { icon: WifiOff, text: m.assistant.offlineLabel, cls: 'bg-amber-50 text-[#6b4510]' }
    : answer.source === 'ai'
      ? { icon: Sparkles, text: m.assistant.aiLabel, cls: 'bg-teal-50 text-teal-700' }
      : { icon: Info, text: answer.fallback ? m.assistant.errors.ai : m.assistant.demoLabel, cls: 'bg-sand text-ink' };
  const SourceIcon = sourceLabel.icon;
  const textLang = langProps(answer.language);

  return (
    <div className="space-y-4">
      <p className={`inline-flex items-start gap-2 rounded-sm px-2.5 py-1 text-[0.9375rem] font-semibold ${sourceLabel.cls}`}>
        <SourceIcon className="mt-0.5 size-4 shrink-0" aria-hidden /> {sourceLabel.text}
      </p>
      <p {...textLang} className="text-[1.1875rem] font-semibold text-navy">{intro}</p>

      {answer.steps.length > 0 && (
        <div>
          <h3 className="sr-only">{m.assistant.stepsTitle}</h3>
          <ol className="space-y-3" {...textLang}>
            {answer.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy text-[1.0625rem] font-bold text-white">{i + 1}</span>
                <span className="pt-1">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {answer.safetyNote && <Notice tone="warning"><span {...textLang}>{answer.safetyNote}</span></Notice>}

      <div className="flex flex-wrap gap-2 pt-1">
        <ListenButton id={id} text={speech} lang={answer.language} label={m.assistant.replay} />
        {lesson && (
          <Link to={`/lesson/${lesson.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-white px-4 font-semibold text-navy hover:bg-softblue">
            <BookOpen className="size-5" aria-hidden /> {m.assistant.relatedLesson}: {tl(lesson.title)}
          </Link>
        )}
        {answer.noMatch && (
          <Link to="/help" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-white px-4 font-semibold text-navy hover:bg-softblue">
            {m.home.helpCta}
          </Link>
        )}
      </div>
    </div>
  );
}
