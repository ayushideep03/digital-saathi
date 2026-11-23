import { Link } from 'react-router-dom';
import { ChevronRight, MessageSquareWarning, BookOpenCheck, Gamepad2, PhoneCall } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { scamExplainers } from '@/content/scams';
import { OnlineSafety } from '@/components/illustrations/Scenes';
import { PageHeader, SectionTitle } from '@/components/ui/misc';

export default function SafeHubPage() {
  const { m, tl, lang } = useLang();
  const items = [
    { to: '/safe/check', icon: MessageSquareWarning, t: m.safe.checkTitle, d: m.safe.checkDesc },
    { to: '/safe/scams', icon: BookOpenCheck, t: m.safe.scamsTitle, d: m.safe.scamsDesc },
    { to: '/safe/simulator', icon: Gamepad2, t: m.safe.simulatorTitle, d: m.safe.simulatorDesc },
  ];
  return (
    <div>
      <div className="grid items-center gap-6 md:grid-cols-[1.5fr_1fr]">
        <PageHeader eyebrow={lang === "hi" || lang === "gbm" ? undefined : "ऑनलाइन सुरक्षा"} title={m.safe.title} desc={m.safe.desc} />
        <OnlineSafety className="mx-auto mb-8 w-full max-w-[240px]" />
      </div>

      <Link to="/safe/emergency" className="mb-8 flex items-center gap-4 rounded-lg bg-danger p-5 text-white hover:bg-danger/90">
        <PhoneCall className="size-8 shrink-0" aria-hidden />
        <span className="flex-1">
          <span className="block text-[1.25rem] font-extrabold">{m.emergency.title}</span>
          <span className="block text-white/90">{m.emergency.helplineLabel}: 1930</span>
        </span>
        <ChevronRight className="size-6 rtl:-scale-x-100" aria-hidden />
      </Link>

      <ul className="grid gap-3 md:grid-cols-3">
        {items.map((it) => (
          <li key={it.to}>
            <Link to={it.to} className="group flex h-full flex-col gap-3 rounded-lg border border-line bg-white p-5 hover:border-navy/40">
              <it.icon className="size-8 text-teal" aria-hidden />
              <span className="text-[1.1875rem] font-bold text-navy group-hover:underline">{it.t}</span>
              <span className="text-base text-muted">{it.d}</span>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="cats" className="mt-12">
        <SectionTitle id="cats">{m.scams.title}</SectionTitle>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {scamExplainers.map((s, i) => (
            <li key={s.id} className="border-b border-line">
              <Link to={`/safe/scams/${s.id}`} className="group flex min-h-16 items-center gap-4 py-3">
                <span className="w-7 text-[0.9375rem] font-bold text-muted" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1">
                  <span className="block font-bold text-navy group-hover:underline">{tl(s.title)}</span>
                  <span className="block text-base text-muted">{tl(s.summary)}</span>
                </span>
                <ChevronRight className="size-5 text-muted rtl:-scale-x-100" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
