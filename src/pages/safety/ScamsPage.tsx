import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, AlertTriangle, ShieldCheck, Siren, Cog, MessageSquareText } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { scamExplainers } from '@/content/scams';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/ui/misc';
import { ListenButton } from '@/components/voice/ListenButton';
import NotFoundPage from '../NotFoundPage';

export function ScamListPage() {
  const { m, tl } = useLang();
  return (
    <div>
      <Link to="/safe" className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-teal"><ArrowLeft className="size-5 rtl:-scale-x-100" aria-hidden /> {m.safe.title}</Link>
      <PageHeader title={m.scams.title} desc={m.scams.desc} />
      <ul className="divide-y divide-line rounded-lg border border-line bg-white">
        {scamExplainers.map((s, i) => (
          <li key={s.id}>
            <Link to={`/safe/scams/${s.id}`} className="group flex min-h-18 items-center gap-4 px-4 py-4 hover:bg-softblue sm:px-6">
              <span className="w-7 font-bold text-muted" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1">
                <span className="block text-[1.125rem] font-bold text-navy group-hover:underline">{tl(s.title)}</span>
                <span className="block text-base text-muted">{tl(s.summary)}</span>
              </span>
              <ChevronRight className="size-5 text-muted rtl:-scale-x-100" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ScamDetailPage() {
  const { scamId } = useParams();
  const { m, tl } = useLang();
  const s = scamExplainers.find((x) => x.id === scamId);
  if (!s) return <NotFoundPage />;
  const idx = scamExplainers.indexOf(s);
  const next = scamExplainers[idx + 1];
  const speech = [tl(s.title), tl(s.howItWorks), m.scams.warningSigns, ...s.warningSigns.map(tl), m.scams.staySafe, ...s.staySafe.map(tl), m.scams.ifTargeted, ...s.ifTargeted.map(tl)].join('. ');

  const block = (title: string, Icon: typeof Cog, items: string[], tone: string) => (
    <section className="rounded-lg border border-line bg-white p-5">
      <h2 className="mb-3 flex items-center gap-2 text-[1.25rem] font-bold"><Icon className={`size-6 ${tone}`} aria-hidden /> {title}</h2>
      <ul className="space-y-2">{items.map((t) => <li key={t} className="flex gap-3"><span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-navy/50" /> <span>{t}</span></li>)}</ul>
    </section>
  );

  return (
    <article>
      <Link to="/safe/scams" className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-teal"><ArrowLeft className="size-5 rtl:-scale-x-100" aria-hidden /> {m.scams.title}</Link>
      <PageHeader eyebrow={`${idx + 1} / ${scamExplainers.length}`} title={tl(s.title)} desc={tl(s.summary)}>
        <div className="mt-4"><ListenButton id={`scam-${s.id}`} text={speech} variant="teal" size="md" /></div>
      </PageHeader>

      <div className="space-y-5">
        <section className="rounded-lg bg-softblue p-5">
          <h2 className="mb-2 flex items-center gap-2 text-[1.25rem] font-bold"><Cog className="size-6 text-navy" aria-hidden /> {m.scams.howItWorks}</h2>
          <p className="text-[1.125rem]">{tl(s.howItWorks)}</p>
        </section>
        <div className="grid gap-5 lg:grid-cols-2">
          {block(m.scams.warningSigns, AlertTriangle, s.warningSigns.map(tl), 'text-amber')}
          {block(m.scams.staySafe, ShieldCheck, s.staySafe.map(tl), 'text-success')}
        </div>
        <section className="rounded-lg border-2 border-danger/30 bg-danger-50 p-5">
          <h2 className="mb-3 flex items-center gap-2 text-[1.25rem] font-bold text-[#7a2b2b]"><Siren className="size-6 text-danger" aria-hidden /> {m.scams.ifTargeted}</h2>
          <ol className="list-decimal space-y-2 ps-6 text-[#4d1f1f]">{s.ifTargeted.map((t) => <li key={tl(t)}>{tl(t)}</li>)}</ol>
          <Button asChild variant="danger" className="mt-4"><a href="tel:1930">{m.emergency.call}</a></Button>
        </section>
        <section className="rounded-lg border border-line bg-white p-5">
          <h2 className="mb-2 flex items-center gap-2 text-[1.25rem] font-bold"><MessageSquareText className="size-6 text-muted" aria-hidden /> {m.scams.example}</h2>
          <blockquote className="rounded-md border-s-4 border-amber bg-ivory p-4 text-[1.0625rem] italic">{tl(s.example)}</blockquote>
          <p className="mt-2 text-base text-muted">{m.scams.exampleNote}</p>
        </section>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild variant="secondary"><Link to="/safe/simulator">{m.scams.practise}</Link></Button>
        {next && <Button asChild variant="ghost"><Link to={`/safe/scams/${next.id}`}>{tl(next.title)} <ChevronRight className="size-5 rtl:-scale-x-100" aria-hidden /></Link></Button>}
      </div>
    </article>
  );
}
