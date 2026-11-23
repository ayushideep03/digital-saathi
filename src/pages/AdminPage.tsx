import { useState } from 'react';
import { Download } from 'lucide-react';
import { placeName } from '@/content/samplePlaces';
import { useLang } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/hooks/useData';
import { useAction } from '@/hooks/useAction';
import { store } from '@/services/data';
import type { HelpRequest, RequestCategory, RequestStatus, Volunteer, Workshop } from '@/services/data/types';
import { Button } from '@/components/ui/button';
import { Badge, Notice, PageHeader, SectionTitle, inputClass } from '@/components/ui/misc';
import { RoleGate } from '@/components/volunteer/RoleGate';
import { STATUS_TONE } from './HelpPage';
import { formatDate } from '@/lib/utils';

const RANGES = ['7', '30', '90', 'all'] as const;
const CATEGORIES: RequestCategory[] = ['smartphone', 'whatsapp', 'payments', 'government', 'safety', 'everyday', 'other'];
const STATUSES: RequestStatus[] = ['pending', 'assigned', 'in_progress', 'resolved'];

/** One-way hash so exported rows cannot be linked back to a person. */
function anon(id: string) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); }
  return 'L' + (h >>> 0).toString(36).toUpperCase();
}

function csvCell(v: unknown) {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function exportCsv(requests: HelpRequest[], workshops: Workshop[], stats: Record<string, unknown>) {
  const lines: string[] = ['Digital Saathi anonymised report', `Generated,${new Date().toISOString()}`, ''];
  lines.push('Metric,Value', ...Object.entries(stats).filter(([, v]) => typeof v === 'number' || v === null).map(([k, v]) => `${k},${v ?? ''}`), '');
  // No names, phone numbers or free-text descriptions are exported.
  lines.push('Request (anonymised learner),Type,Category,Language,Contact preference,Status,Created,Updated');
  for (const r of requests) lines.push([anon(r.userId), r.type, r.category, r.preferredLanguage, r.contactPreference, r.status, r.createdAt.slice(0, 10), r.updatedAt.slice(0, 10)].map(csvCell).join(','));
  lines.push('', 'Workshop date,Location,Attendance,Pre-training score,Post-training score');
  for (const w of workshops) lines.push([w.date.slice(0, 10), w.location, w.attendanceCount, w.preScoreAvg ?? '', w.postScoreAvg ?? ''].map(csvCell).join(','));
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `digital-saathi-report-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function Bars({ data, labels }: { data: Record<string, number>; labels: Record<string, string> }) {
  const max = Math.max(1, ...Object.values(data));
  const entries = Object.entries(labels);
  return (
    <table className="w-full text-base">
      <tbody>
        {entries.map(([k, label]) => (
          <tr key={k}>
            <th scope="row" className="w-2/5 py-1.5 pe-3 text-start font-semibold text-navy">{label}</th>
            <td className="py-1.5">
              <div className="flex items-center gap-2">
                <div className="h-3 rounded-full bg-teal" style={{ width: `${((data[k] ?? 0) / max) * 100}%`, minWidth: data[k] ? 6 : 0 }} aria-hidden />
                <span className="font-bold text-navy">{data[k] ?? 0}</span>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function AdminPage() {
  const { m, lang } = useLang();
  const { isDemo } = useAuth();
  const [range, setRange] = useState<(typeof RANGES)[number]>('90');
  const [category, setCategory] = useState<string>('all');
  const sinceDays = range === 'all' ? null : Number(range);
  const assign = useAction();

  const { data: stats, error } = useData(() => store.getAdminStats({ sinceDays, category }), [sinceDays, category]);
  const { data: requests } = useData(() => store.listRequests(), []);
  const { data: volunteers } = useData(() => store.listVolunteers(), []);
  const { data: workshops } = useData(() => store.listWorkshops(), []);

  const since = sinceDays ? Date.now() - sinceDays * 86_400_000 : 0;
  const filtered = (requests ?? []).filter((r) => new Date(r.createdAt).getTime() >= since && (category === 'all' || r.category === category));
  const pastWorkshops = (workshops ?? []).filter((w) => new Date(w.date).getTime() <= Date.now() && new Date(w.date).getTime() >= since);
  const volName = (id: string | null) => (volunteers ?? []).find((v: Volunteer) => v.volunteerId === id)?.name ?? m.admin.unassigned;

  const metricCards = stats ? [
    [m.admin.metrics.learners, stats.learners], [m.admin.metrics.volunteers, stats.volunteers], [m.admin.metrics.sessions, stats.sessions],
    [m.admin.metrics.lessons, stats.lessonsCompleted], [m.admin.metrics.requests, stats.requests], [m.admin.metrics.resolved, stats.resolved],
    [m.admin.metrics.attendance, stats.attendance], [m.admin.metrics.improvement, stats.avgImprovement == null ? '—' : `+${stats.avgImprovement}`],
  ] as const : [];

  return (
    <RoleGate allow={['admin']} message={m.admin.accessDenied}>
      <PageHeader title={m.admin.title} desc={m.admin.desc} />
      {isDemo && <Notice tone="warning" className="mb-6" title={m.admin.demoNotice} />}

      <div className="mb-8 grid items-end gap-4 rounded-lg border border-line bg-white p-4 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_auto]">
        <div>
          <label htmlFor="range" className="mb-1 block font-semibold text-navy">{m.admin.range}</label>
          <select id="range" value={range} onChange={(e) => setRange(e.target.value as typeof range)} className={inputClass}>
            {RANGES.map((r) => <option key={r} value={r}>{m.admin.ranges[r]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cat" className="mb-1 block font-semibold text-navy">{m.admin.category}</label>
          <select id="cat" value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
            <option value="all">{m.admin.allCategories}</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{m.help.categories[c]}</option>)}
          </select>
        </div>
        <Button variant="secondary" disabled={!stats} onClick={() => stats && exportCsv(filtered, pastWorkshops, { ...stats, byCategory: undefined, byStatus: undefined })}>
          <Download className="size-5" aria-hidden /> {m.admin.export}
        </Button>
      </div>
      <p className="-mt-6 mb-8 text-base text-muted">{m.admin.exportNote}</p>

      {error && <Notice tone="danger">{m.common.errorGeneric}</Notice>}
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {metricCards.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-line bg-white p-4">
            <dt className="text-base font-semibold text-muted">{label}</dt>
            <dd className="mt-1 text-[1.75rem] font-extrabold text-navy">{value}</dd>
          </div>
        ))}
      </dl>

      {stats && (
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-lg border border-line bg-white p-5" aria-labelledby="bycat">
            <h2 id="bycat" className="mb-3 text-[1.25rem] font-bold">{m.admin.byCategory}</h2>
            <Bars data={stats.byCategory} labels={Object.fromEntries(CATEGORIES.map((c) => [c, m.help.categories[c]]))} />
          </section>
          <section className="rounded-lg border border-line bg-white p-5" aria-labelledby="bystatus">
            <h2 id="bystatus" className="mb-3 text-[1.25rem] font-bold">{m.admin.byStatus}</h2>
            <Bars data={stats.byStatus} labels={Object.fromEntries(STATUSES.map((s) => [s, m.help.status[s]]))} />
          </section>
        </div>
      )}

      <section aria-labelledby="req-table" className="mt-12">
        <SectionTitle id="req-table">{m.admin.requestsTitle}</SectionTitle>
        {assign.failed && <Notice tone="danger" role="alert" className="mb-3">{m.common.errorGeneric}</Notice>}
        <div className="overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full min-w-[640px] text-start text-base">
            <thead className="border-b border-line bg-ivory text-[0.9375rem] text-muted">
              <tr><th className="p-3">{m.admin.request}</th><th className="p-3">{m.admin.category}</th><th className="p-3">{m.admin.status}</th><th className="p-3">{m.admin.volunteer}</th><th className="p-3">{m.admin.date}</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.slice(0, 40).map((r) => (
                <tr key={r.requestId}>
                  <td className="p-3 font-mono text-[0.875rem]">{r.requestId.slice(0, 10)}{r.type === 'workshop' && <Badge tone="navy" className="ms-2">{m.volunteer.workshop}</Badge>}</td>
                  <td className="p-3">{m.help.categories[r.category]}</td>
                  <td className="p-3"><Badge tone={STATUS_TONE[r.status]}>{m.help.status[r.status]}</Badge></td>
                  <td className="p-3">
                    {r.status === 'resolved' ? volName(r.assignedVolunteerId) : (
                      <>
                        <label htmlFor={`as-${r.requestId}`} className="sr-only">{m.admin.assignTo}</label>
                        <select id={`as-${r.requestId}`} value={r.assignedVolunteerId ?? ''} className="min-h-11 rounded-md border border-sand-300 bg-white px-2"
                          disabled={assign.busy} onChange={(e) => { const v = e.target.value; void assign.run(() => store.updateRequest(r.requestId, { assignedVolunteerId: v || null, status: v ? (r.status === 'pending' ? 'assigned' : r.status) : 'pending' })); }}>
                          <option value="">{m.admin.unassigned}</option>
                          {(volunteers ?? []).map((v) => <option key={v.volunteerId} value={v.volunteerId}>{v.name} ({v.assignedRequests})</option>)}
                        </select>
                      </>
                    )}
                  </td>
                  <td className="p-3 whitespace-nowrap">{formatDate(r.createdAt, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="ws-table" className="mt-12">
        <SectionTitle id="ws-table">{m.admin.workshopsTitle}</SectionTitle>
        <div className="overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full min-w-[640px] text-start text-base">
            <thead className="border-b border-line bg-ivory text-[0.9375rem] text-muted">
              <tr><th className="p-3">{m.admin.date}</th><th className="p-3">{m.admin.location}</th><th className="p-3">{m.admin.attendance}</th><th className="p-3">{m.admin.preScore}</th><th className="p-3">{m.admin.postScore}</th><th className="p-3">{m.admin.feedback}</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {pastWorkshops.map((w) => (
                <tr key={w.workshopId}>
                  <td className="p-3 whitespace-nowrap">{formatDate(w.date, lang)}</td>
                  <td className="p-3">{placeName(w.location, lang)}</td>
                  <td className="p-3 font-bold">{w.attendanceCount}</td>
                  <td className="p-3">{w.preScoreAvg ?? '—'}%</td>
                  <td className="p-3">{w.postScoreAvg ?? '—'}%{w.preScoreAvg != null && w.postScoreAvg != null && <span className="ms-2 font-bold text-success">+{w.postScoreAvg - w.preScoreAvg}</span>}</td>
                  <td className="p-3 text-muted">{w.feedbackSummary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </RoleGate>
  );
}
