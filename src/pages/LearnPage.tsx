import { Link } from 'react-router-dom';
import { ChevronRight, CloudDownload, CheckCircle2, Hand } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { useProgress } from '@/hooks/useProgress';
import { useOfflineReady } from '@/hooks/useOfflineReady';
import { MODULE_ORDER, lessonsByModule } from '@/content';
import { MODULE_ICON } from '@/components/learning/moduleMeta';
import { IconTile } from '@/components/illustrations/StepIllustration';
import { PageHeader, ProgressBar } from '@/components/ui/misc';

export default function LearnPage() {
  const { m, f } = useLang();
  const { byLesson } = useProgress();
  const offline = useOfflineReady();

  return (
    <div>
      <PageHeader title={m.learn.title} desc={m.learn.desc}>
        <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-base font-semibold text-navy ring-1 ring-line">
          {offline ? <CheckCircle2 className="size-5 text-success" aria-hidden /> : <CloudDownload className="size-5 text-muted" aria-hidden />}
          {offline ? m.learn.offlineReady : m.learn.offlineNotReady}
        </p>
      </PageHeader>

      <Link to="/path" className="group mb-3 flex items-center gap-4 rounded-lg border border-teal/40 bg-white p-5 hover:bg-teal-50">
        <span className="flex-1">
          <span className="block text-[1.1875rem] font-bold text-navy group-hover:underline">{m.path.navLabel}</span>
          <span className="block text-base text-muted">{m.path.desc}</span>
        </span>
        <ChevronRight className="size-6 text-muted" aria-hidden />
      </Link>
      <Link to="/practice" className="group mb-6 flex items-center gap-4 rounded-lg bg-teal-50 p-5 hover:bg-teal-50/70">
        <Hand className="size-8 shrink-0 text-teal" aria-hidden />
        <span className="flex-1">
          <span className="block text-[1.1875rem] font-bold text-navy group-hover:underline">{m.practice.homeTitle}</span>
          <span className="block text-base text-muted">{m.practice.homeDesc}</span>
        </span>
        <ChevronRight className="size-6 text-muted" aria-hidden />
      </Link>

      <ol className="space-y-4">
        {MODULE_ORDER.map((mod, i) => {
          const lessons = lessonsByModule[mod];
          const done = lessons.filter((l) => byLesson.get(l.id)?.completionStatus === 'completed').length;
          return (
            <li key={mod}>
              <Link to={`/learn/${mod}`} className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-lg border border-line bg-white p-5 hover:border-navy/40 sm:gap-6 sm:p-6">
                <span className="flex flex-col items-center gap-2">
                  <span className="text-[0.875rem] font-bold text-muted" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                  <IconTile name={MODULE_ICON[mod]} size="lg" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[1.25rem] font-bold text-navy group-hover:underline">{m.modules[mod].name}</span>
                  <span className="mt-1 block text-muted">{m.modules[mod].desc}</span>
                  <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-base">
                    <span className="font-semibold text-navy">{f(m.learn.lessonsCount, { n: lessons.length })}</span>
                    <span className="text-muted">{f(m.learn.completedCount, { done, total: lessons.length })}</span>
                  </span>
                  <span className="mt-2 block max-w-xs"><ProgressBar value={(done / lessons.length) * 100} label={f(m.learn.completedCount, { done, total: lessons.length })} /></span>
                </span>
                <ChevronRight className="size-6 text-muted" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
