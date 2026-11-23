import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle, CircleDot, Clock, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { lessonState } from '@/services/learning/activity';
import { useLang } from '@/context/LanguageContext';
import { useProgress } from '@/hooks/useProgress';
import { MODULE_ORDER, lessonsByModule } from '@/content';
import type { ModuleId } from '@/types/content';
import { MODULE_ICON } from '@/components/learning/moduleMeta';
import { IconTile } from '@/components/illustrations/StepIllustration';
import { Badge, PageHeader } from '@/components/ui/misc';
import NotFoundPage from './NotFoundPage';

export default function ModulePage() {
  const { moduleId } = useParams();
  const { m, f, tl } = useLang();
  const { byLesson } = useProgress();
  if (!moduleId || !MODULE_ORDER.includes(moduleId as ModuleId)) return <NotFoundPage />;
  const mod = moduleId as ModuleId;
  const lessons = lessonsByModule[mod];

  return (
    <div>
      <Link to="/learn" className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-teal"><ArrowLeft className="size-5 rtl:-scale-x-100" aria-hidden /> {m.learn.allModules}</Link>
      <div className="flex items-start gap-5">
        <IconTile name={MODULE_ICON[mod]} size="lg" className="mt-1 hidden sm:inline-flex" />
        <PageHeader title={m.modules[mod].name} desc={m.modules[mod].desc} />
      </div>

      <ol className="relative space-y-3 before:absolute before:bottom-6 before:start-[1.4rem] before:top-6 before:w-0.5 before:bg-line sm:before:start-[1.65rem]">
        {lessons.map((l, i) => {
          const status = lessonState(byLesson.get(l.id));
          const StatusIcon = status === 'completed' ? CheckCircle2 : status === 'inProgress' ? CircleDot : Circle;
          const cta = status === 'completed' ? m.learn.readAgain : status === 'inProgress' ? m.learn.continueLesson : m.learn.startLesson;
          return (
            <li key={l.id} className="relative">
              <div className="flex items-start gap-4 rounded-lg border border-line bg-white p-4 sm:p-5">
                <span className="relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full bg-white sm:size-8">
                  <StatusIcon className={status === 'completed' ? 'size-7 text-success' : status === 'inProgress' ? 'size-7 text-teal' : 'size-7 text-sand-300'} aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="text-[0.875rem] font-bold text-muted">{i + 1}.</span>
                  <h2 className="text-[1.125rem] font-bold text-navy">{tl(l.title)}</h2>
                  <p className="mt-1 text-base text-muted">{tl(l.intro)}</p>
                  <p className="mt-2 flex flex-wrap items-center gap-2">
                    <Badge tone={l.difficulty === 'beginner' ? 'teal' : 'info'}>{m.common[l.difficulty]}</Badge>
                    <Badge><Clock className="size-4" aria-hidden /> {f(m.common.minutes, { n: l.durationMin })}</Badge>
                    <Badge tone={status === 'completed' ? 'success' : 'neutral'}>{m.lesson.status[status]}</Badge>
                  </p>
                  <Button asChild size="sm" variant={status === 'completed' ? 'secondary' : 'teal'} className="mt-3">
                    <Link to={`/lesson/${l.id}`} aria-label={`${cta}: ${tl(l.title)}`}>
                      {status === 'completed' ? <RotateCcw className="size-4" aria-hidden /> : <Play className="size-4 fill-current rtl:-scale-x-100" aria-hidden />} {cta}
                    </Link>
                  </Button>
                </div>
                <IconTile name={l.illustration} className="hidden sm:inline-flex" />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
