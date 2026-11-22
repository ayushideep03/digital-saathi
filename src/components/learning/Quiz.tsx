import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import type { QuizQuestion } from '@/types/content';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/** Short multiple-choice quiz. Reports the score once every question is checked. */
export function Quiz({ questions, onFinished, idPrefix }: { questions: QuizQuestion[]; onFinished: (score: number, total: number) => void; idPrefix: string }) {
  const { m, f, tl } = useLang();
  const [selected, setSelected] = useState<(number | null)[]>(() => questions.map(() => null));
  const [checked, setChecked] = useState<boolean[]>(() => questions.map(() => false));
  const [round, setRound] = useState(0);

  const allChecked = checked.every(Boolean);
  const score = questions.reduce((s, q, i) => s + (checked[i] && selected[i] === q.correctIndex ? 1 : 0), 0);

  const check = (qi: number) => {
    const next = checked.map((c, i) => (i === qi ? true : c));
    setChecked(next);
    if (next.every(Boolean)) {
      const final = questions.reduce((s, q, i) => s + (selected[i] === q.correctIndex ? 1 : 0), 0);
      onFinished(final, questions.length);
    }
  };

  return (
    <div className="space-y-6" key={round}>
      {questions.map((q, qi) => {
        const isChecked = checked[qi];
        const right = selected[qi] === q.correctIndex;
        const name = `${idPrefix}-q${qi}-${round}`;
        return (
          <fieldset key={qi} className="rounded-lg border border-line bg-white p-5">
            <legend className="sr-only">{tl(q.question)}</legend>
            <p className="mb-3 text-[1.125rem] font-bold text-navy" aria-hidden>{qi + 1}. {tl(q.question)}</p>
            <div className="grid gap-2">
              {q.options.map((o, oi) => {
                const isSel = selected[qi] === oi;
                const showRight = isChecked && oi === q.correctIndex;
                const showWrong = isChecked && isSel && !right;
                return (
                  <label key={oi} className={cn(
                    'flex min-h-12 cursor-pointer items-start gap-3 rounded-md border px-4 py-3',
                    showRight ? 'border-success bg-success-50' : showWrong ? 'border-danger bg-danger-50' : isSel ? 'border-teal bg-teal-50' : 'border-sand-300 hover:border-navy/40',
                    isChecked && 'cursor-default',
                  )}>
                    <input type="radio" name={name} className="mt-1.5 size-5 accent-teal" checked={isSel} disabled={isChecked}
                      onChange={() => setSelected((s) => s.map((v, i) => (i === qi ? oi : v)))} />
                    <span className="flex-1">{tl(o)}</span>
                    {showRight && <CheckCircle2 className="size-6 shrink-0 text-success" aria-label={m.lesson.correct} />}
                    {showWrong && <XCircle className="size-6 shrink-0 text-danger" aria-label={m.lesson.incorrect} />}
                  </label>
                );
              })}
            </div>
            {!isChecked ? (
              <Button type="button" className="mt-4" variant="secondary" disabled={selected[qi] == null} onClick={() => check(qi)}>{m.lesson.check}</Button>
            ) : (
              <p role="status" className={cn('mt-4 rounded-md p-3', right ? 'bg-success-50 text-[#1c5a40]' : 'bg-amber-50 text-[#6b4510]')}>
                <strong>{right ? m.lesson.correct : m.lesson.incorrect}</strong> {tl(q.explanation)}
              </p>
            )}
          </fieldset>
        );
      })}
      {allChecked && (
        <div className="flex flex-wrap items-center gap-4" role="status">
          <p className="text-[1.125rem] font-bold text-navy">{f(m.lesson.score, { score, total: questions.length })}</p>
          <Button type="button" variant="ghost" size="sm" onClick={() => { setSelected(questions.map(() => null)); setChecked(questions.map(() => false)); setRound((r) => r + 1); }}>
            <RotateCcw className="size-4" aria-hidden /> {m.lesson.retakeQuiz}
          </Button>
        </div>
      )}
    </div>
  );
}
