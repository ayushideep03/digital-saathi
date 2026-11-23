import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronRight, Lightbulb, MessageSquareWarning, BookOpenCheck, Gamepad2, PhoneCall, Send, Hand } from 'lucide-react';
import { practiceSims } from '@/content/practice';
import { PathIntro, usePlan } from '@/pages/PathPage';
import { Route as RouteIcon } from 'lucide-react';
import { fillLabels } from '@/content/practiceText';
import type { L10n } from '@/types/content';
import { useLang } from '@/context/LanguageContext';
import { useProgress } from '@/hooks/useProgress';
import { MODULE_ORDER, allLessons, getLesson, lessonsByModule } from '@/content';
import { safetyTips } from '@/content/tips';
import { MODULE_ICON } from '@/components/learning/moduleMeta';
import { IconTile } from '@/components/illustrations/StepIllustration';
import { SeniorWithPhone, VolunteerHelping } from '@/components/illustrations/Scenes';
import { MicButton } from '@/components/voice/MicButton';
import { ListenButton } from '@/components/voice/ListenButton';
import { Button } from '@/components/ui/button';
import { ProgressBar, SectionTitle, inputClass } from '@/components/ui/misc';
import { cn } from '@/lib/utils';

function dayOfYear() {
  const now = new Date();
  return Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000);
}

export default function HomePage() {
  const { m, f, tl: tlRaw, lang } = useLang();
  const tl = (x: L10n) => fillLabels(tlRaw(x), lang);
  const navigate = useNavigate();
  const { progress, byLesson } = useProgress();
  const [q, setQ] = useState('');
  const { data: plan, loading: planLoading } = usePlan();
  const pathNext = plan?.lessonIds.map((id) => getLesson(id)).find((l) => l && byLesson.get(l.id)?.completionStatus !== 'completed');

  const inProgress = [...progress]
    .filter((p) => p.completionStatus === 'in_progress')
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map((p) => getLesson(p.lessonId))
    .filter((l): l is NonNullable<typeof l> => !!l)
    .slice(0, 3);
  const tip = safetyTips[dayOfYear() % safetyTips.length];

  const onAsk = (e: FormEvent) => {
    e.preventDefault();
    if (q.trim()) navigate(`/ask?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <div className="space-y-14">
      {/* Welcome */}
      <section className="grid items-center gap-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow mb-3">{m.common.tagline}</p>
          <h1 className="text-[1.875rem] font-extrabold sm:text-[2.25rem]">{m.home.greeting}</h1>
          <p className="mt-3 max-w-xl text-[1.1875rem] text-muted">{m.home.subtitle}</p>
        </div>
        <SeniorWithPhone className="mx-auto hidden w-full max-w-[300px] sm:block" />
      </section>

      {/* Primary voice interaction */}
      <section aria-labelledby="ask-title" className="overflow-hidden rounded-lg bg-navy sm:-mt-6 text-white shadow-raised">
        <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[auto_1fr] md:items-center">
          <div className="flex flex-col items-center [&_p]:text-white">
            <MicButton state="idle" onStart={() => navigate('/ask?listen=1')} onStop={() => {}} label={m.home.tapToSpeak} listeningLabel={m.assistant.listening} />
          </div>
          <div>
            <h2 id="ask-title" className="text-[1.5rem] font-bold text-white">{m.home.askTitle}</h2>
            <p className="mt-1 text-[1.125rem] text-white/85">{m.home.askDesc}</p>
            <form onSubmit={onAsk} className="mt-5 flex flex-col gap-2 sm:flex-row">
              <label htmlFor="home-ask" className="sr-only">{m.home.typeInstead}</label>
              <input id="home-ask" value={q} onChange={(e) => setQ(e.target.value)} placeholder={m.home.typeInstead} className={cn(inputClass, 'border-transparent')} maxLength={500} />
              <Button type="submit" variant="teal" className="shrink-0"><Send className="size-5" aria-hidden /> {m.assistant.send}</Button>
            </form>
            <p className="mt-4 text-base font-semibold text-white/70">{m.home.tryAsking}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {m.assistant.examples.map((ex) => (
                <li key={ex}>
                  <Link to={`/ask?q=${encodeURIComponent(ex)}`} className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-4 text-base text-white hover:bg-white/10">{ex}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Personalised learning path */}
      {!planLoading && (plan ? (
        pathNext && (
          <Link to={`/lesson/${pathNext.id}`} className="group flex items-center gap-4 rounded-lg border-2 border-teal bg-white p-5 hover:bg-teal-50">
            <RouteIcon className="size-8 shrink-0 text-teal" aria-hidden />
            <span className="flex-1">
              <span className="block text-[0.9375rem] font-semibold text-muted">{m.path.homeNext}</span>
              <span className="block text-[1.25rem] font-bold text-navy group-hover:underline">{tl(pathNext.title)}</span>
            </span>
            <ChevronRight className="size-6 text-muted" aria-hidden />
          </Link>
        )
      ) : <PathIntro compact />)}

      {/* Learn by doing: practise on a pretend phone */}
      <section aria-labelledby="practice-title" className="rounded-lg border border-line bg-teal-50 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-xl">
            <h2 id="practice-title" className="flex items-center gap-2 text-[1.375rem] font-bold"><Hand className="size-6 text-teal" aria-hidden /> {m.practice.homeTitle}</h2>
            <p className="mt-1 text-muted">{m.practice.homeDesc}</p>
          </div>
          <Button asChild variant="teal"><Link to="/practice">{m.practice.start}</Link></Button>
        </div>
        <ul className="mt-4 flex flex-wrap gap-2">
          {practiceSims.map((s) => (
            <li key={s.id}>
              <Link to={`/practice/${s.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-teal/30 bg-white px-4 font-semibold text-navy hover:border-teal">
                {tl(s.title)}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* A: Continue learning */}
      <section aria-labelledby="continue-title">
        <SectionTitle id="continue-title">{m.home.continueTitle}</SectionTitle>
        {inProgress.length === 0 ? (
          <div className="flex flex-col items-start gap-4 rounded-lg border border-dashed border-sand-300 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted">{m.home.continueEmpty}</p>
            <Button asChild variant="secondary"><Link to="/learn/smartphone">{m.home.startFirst} <ArrowRight className="size-5" aria-hidden /></Link></Button>
          </div>
        ) : (
          <ul className="divide-y divide-line rounded-lg border border-line bg-white">
            {inProgress.map((l) => (
              <li key={l.id}>
                <Link to={`/lesson/${l.id}`} className="flex min-h-16 items-center gap-4 px-4 py-3 hover:bg-softblue sm:px-5">
                  <IconTile name={l.illustration} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-navy">{tl(l.title)}</span>
                    <span className="block text-base text-muted">{m.modules[l.moduleId].name} · {f(m.common.minutes, { n: l.durationMin })}</span>
                  </span>
                  <span className="hidden font-semibold text-teal sm:inline">{m.learn.continue}</span>
                  <ChevronRight className="size-5 text-muted" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* B: Learn digital skills */}
      <section aria-labelledby="learn-title">
        <SectionTitle id="learn-title" action={<Link to="/learn" className="inline-flex min-h-11 items-center font-semibold text-teal underline-offset-4 hover:underline">{m.common.viewAll}</Link>}>{m.home.learnTitle}</SectionTitle>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {MODULE_ORDER.map((mod) => {
            const lessons = lessonsByModule[mod];
            const done = lessons.filter((l) => byLesson.get(l.id)?.completionStatus === 'completed').length;
            return (
              <li key={mod} className="border-b border-line">
                <Link to={`/learn/${mod}`} className="group flex min-h-20 items-center gap-4 py-4">
                  <IconTile name={MODULE_ICON[mod]} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[1.125rem] font-bold text-navy group-hover:underline">{m.modules[mod].name}</span>
                    <span className="block text-base text-muted">{m.modules[mod].desc}</span>
                    <span className="mt-2 block max-w-48"><ProgressBar value={(done / lessons.length) * 100} label={f(m.learn.completedCount, { done, total: lessons.length })} /></span>
                  </span>
                  <ChevronRight className="size-5 text-muted" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-base text-muted">{f(m.learn.lessonsCount, { n: allLessons.length })}</p>
      </section>

      {/* C: Stay safe online */}
      <section aria-labelledby="safe-title">
        <SectionTitle id="safe-title">{m.home.safeTitle}</SectionTitle>
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { to: '/safe/check', icon: MessageSquareWarning, t: m.home.safeCheck, d: m.home.safeCheckDesc },
            { to: '/safe/scams', icon: BookOpenCheck, t: m.home.safeLearn, d: m.home.safeLearnDesc },
            { to: '/safe/simulator', icon: Gamepad2, t: m.home.safeQuiz, d: m.home.safeQuizDesc },
          ].map((it) => (
            <Link key={it.to} to={it.to} className="group flex gap-4 rounded-lg border border-line bg-white p-5 hover:border-navy/40">
              <it.icon className="mt-1 size-7 shrink-0 text-teal" aria-hidden />
              <span>
                <span className="block font-bold text-navy group-hover:underline">{it.t}</span>
                <span className="block text-base text-muted">{it.d}</span>
              </span>
            </Link>
          ))}
        </div>
        <Link to="/safe/emergency" className="mt-3 flex min-h-14 items-center gap-3 rounded-md bg-danger-50 px-4 py-3 font-bold text-danger hover:bg-danger/10">
          <PhoneCall className="size-5" aria-hidden /> {m.home.emergencyStrip} <ChevronRight className="ms-auto size-5" aria-hidden />
        </Link>
      </section>

      {/* D + E: Help and daily tip */}
      <div className="grid gap-6 md:grid-cols-2">
        <section aria-labelledby="help-title" className="flex flex-col rounded-lg border border-line bg-white p-6">
          <VolunteerHelping className="mb-4 w-full max-w-[240px]" />
          <h2 id="help-title" className="text-[1.375rem] font-bold">{m.home.helpTitle}</h2>
          <p className="mt-2 text-muted">{m.home.helpDesc}</p>
          <Button asChild variant="primary" className="mt-5 self-start"><Link to="/help">{m.home.helpCta}</Link></Button>
        </section>
        <section aria-labelledby="tip-title" className="flex flex-col rounded-lg bg-teal-50 p-6">
          <p className="eyebrow flex items-center gap-2"><Lightbulb className="size-5" aria-hidden /> <span id="tip-title">{m.home.tipTitle}</span></p>
          <p className="mt-4 text-[1.3125rem] font-semibold leading-relaxed text-navy">{tl(tip.text)}</p>
          <div className="mt-auto pt-5"><ListenButton id={`tip-${tip.id}`} text={tl(tip.text)} /></div>
        </section>
      </div>
    </div>
  );
}
