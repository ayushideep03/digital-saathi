import { useEffect, useState, type FormEvent } from 'react';
import { BadgeCheck, Phone, MessageCircle, Users, UserPlus, PlayCircle, CheckCircle2, EyeOff } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/hooks/useData';
import { useAction } from '@/hooks/useAction';
import { store } from '@/services/data';
import type { HelpRequest, RequestContact } from '@/services/data/types';
import { SKILLS, lessonForSkill } from '@/content';
import type { SkillId } from '@/types/content';
import { Button } from '@/components/ui/button';
import { Badge, Notice, PageHeader, inputClass } from '@/components/ui/misc';
import { RoleGate } from '@/components/volunteer/RoleGate';
import { STATUS_TONE } from './HelpPage';
import { cn, formatDate } from '@/lib/utils';

type Tab = 'open' | 'mine' | 'resolved';

function AssessmentForm({ request }: { request: HelpRequest }) {
  const { m } = useLang();
  const { userId } = useAuth();
  const [skill, setSkill] = useState<SkillId | ''>('');
  const [observed, setObserved] = useState(false);
  const [saved, setSaved] = useState(false);
  const action = useAction();
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const lesson = skill ? lessonForSkill(skill) : undefined;
    if (!lesson || !observed || !userId || action.busy) return;
    if (!(await action.run(() => store.recordAssessment(request.userId, lesson.id, userId)))) return;
    setSaved(true);
    setSkill('');
    setObserved(false);
  };
  return (
    <form onSubmit={submit} className="mt-4 space-y-3 rounded-md bg-softblue p-4">
      <p className="font-bold text-navy">{m.volunteer.assessTitle}</p>
      <p className="text-base text-muted">{m.volunteer.assessDesc}</p>
      <label htmlFor={`skill-${request.requestId}`} className="block font-semibold text-navy">{m.volunteer.skill}</label>
      <select id={`skill-${request.requestId}`} value={skill} onChange={(e) => { setSkill(e.target.value as SkillId); setSaved(false); }} className={inputClass}>
        <option value="">—</option>
        {SKILLS.map((s) => <option key={s} value={s}>{m.progress.skills[s]}</option>)}
      </select>
      <label className="flex cursor-pointer gap-3">
        <input type="checkbox" checked={observed} onChange={(e) => setObserved(e.target.checked)} className="mt-1 size-5 shrink-0 accent-teal" />
        <span className="text-base">{m.volunteer.observed}</span>
      </label>
      <Button type="submit" size="sm" variant="teal" disabled={!skill || !observed}><BadgeCheck className="size-4" aria-hidden /> {m.volunteer.saveAssessment}</Button>
      {saved && <p role="status" className="font-semibold text-success">{m.volunteer.assessmentSaved}</p>}
      {action.failed && <p role="alert" className="font-semibold text-danger">{m.common.errorGeneric}</p>}
    </form>
  );
}

function RequestItem({ r, myId, isAdmin }: { r: HelpRequest; myId: string; isAdmin: boolean }) {
  const { m, lang } = useLang();
  const [notes, setNotes] = useState(r.notes);
  const [saved, setSaved] = useState(false);
  const [contact, setContact] = useState<RequestContact | null | 'hidden'>('hidden');
  const action = useAction();
  const mine = r.assignedVolunteerId === myId;

  // Contact details are fetched only for requests assigned to this volunteer (or admins).
  useEffect(() => {
    if ((mine || isAdmin) && r.contactPreference !== 'inPerson') store.getContact(r.requestId).then(setContact);
    else setContact('hidden');
  }, [mine, isAdmin, r.requestId, r.contactPreference]);

  const ContactIcon = r.contactPreference === 'whatsapp' ? MessageCircle : r.contactPreference === 'phone' ? Phone : Users;

  return (
    <li className="rounded-lg border border-line bg-white p-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={STATUS_TONE[r.status]}>{m.help.status[r.status]}</Badge>
        <Badge tone="info">{m.help.categories[r.category]}</Badge>
        {r.type === 'workshop' && <Badge tone="navy">{m.volunteer.workshop}{r.workshop ? ` · ${m.volunteer.people.replace('{n}', String(r.workshop.size))}` : ''}</Badge>}
        <span className="ms-auto text-[0.9375rem] text-muted">{m.volunteer.created}: {formatDate(r.createdAt, lang)}</span>
      </div>
      <p className="mt-3 text-[1.125rem]">{r.description}</p>
      {r.workshop && <p className="mt-1 text-base text-muted">{r.workshop.place}</p>}
      <dl className="mt-3 grid gap-x-6 gap-y-1 text-base sm:grid-cols-3">
        <div><dt className="inline font-semibold text-navy">{m.volunteer.level}: </dt><dd className="inline">{m.help.levels[r.level]}</dd></div>
        <div><dt className="inline font-semibold text-navy">{m.volunteer.language}: </dt><dd className="inline">{m.langNames[r.preferredLanguage]}</dd></div>
        <div><dt className="inline font-semibold text-navy">{m.volunteer.learner}: </dt><dd className="inline font-mono text-[0.9375rem]">{r.userId.slice(0, 10)}</dd></div>
      </dl>

      <div className="mt-3 flex items-start gap-2 rounded-md bg-ivory p-3 text-base">
        <ContactIcon className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden />
        {r.contactPreference === 'inPerson' ? <span>{m.volunteer.noContact}</span>
          : contact === 'hidden' ? <span className="flex items-center gap-2 text-muted"><EyeOff className="size-4" aria-hidden /> {m.volunteer.contactHidden}</span>
          : contact ? <span><span className="font-semibold">{m.volunteer.contact}:</span> {contact.firstName} · <a className="font-semibold text-teal underline" href={`tel:${contact.phone}`}>{contact.phone}</a></span>
          : <span className="text-muted">—</span>}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {r.status === 'pending' && !r.assignedVolunteerId && (
          <Button size="sm" disabled={action.busy} onClick={() => action.run(() => store.updateRequest(r.requestId, { assignedVolunteerId: myId, status: 'assigned' }))}><UserPlus className="size-4" aria-hidden /> {m.volunteer.assignToMe}</Button>
        )}
        {(mine || isAdmin) && r.status === 'assigned' && (
          <Button size="sm" variant="secondary" disabled={action.busy} onClick={() => action.run(() => store.updateRequest(r.requestId, { status: 'in_progress' }))}><PlayCircle className="size-4" aria-hidden /> {m.volunteer.startWork}</Button>
        )}
        {(mine || isAdmin) && (r.status === 'assigned' || r.status === 'in_progress') && (
          <Button size="sm" variant="teal" disabled={action.busy} onClick={() => action.run(() => store.updateRequest(r.requestId, { status: 'resolved', notes }))}><CheckCircle2 className="size-4" aria-hidden /> {m.volunteer.resolve}</Button>
        )}
      </div>

      {(mine || isAdmin) && r.status !== 'pending' && (
        <div className="mt-4">
          <label htmlFor={`notes-${r.requestId}`} className="mb-1 block font-semibold text-navy">{m.volunteer.notes}</label>
          <textarea id={`notes-${r.requestId}`} rows={2} maxLength={1000} value={notes} onChange={(e) => { setNotes(e.target.value); setSaved(false); }} placeholder={m.volunteer.notesPlaceholder} className={inputClass} />
          <div className="mt-2 flex items-center gap-3">
            <Button size="sm" variant="secondary" disabled={action.busy} onClick={async () => { if (await action.run(() => store.updateRequest(r.requestId, { notes }))) setSaved(true); }}>{m.volunteer.saveNotes}</Button>
            {saved && <span role="status" className="font-semibold text-success">{m.volunteer.saved}</span>}
          </div>
        </div>
      )}
      {action.failed && <Notice tone="danger" role="alert" className="mt-3">{m.common.errorGeneric}</Notice>}
      {mine && r.type === 'help' && r.status !== 'pending' && <AssessmentForm request={r} />}
    </li>
  );
}

export default function VolunteerPage() {
  const { m } = useLang();
  const { userId, role, isDemo } = useAuth();
  const [tab, setTab] = useState<Tab>('open');
  const { data, loading, error } = useData(() => store.listRequests(), []);
  const isAdmin = role === 'admin';
  const myId = userId ?? '';

  const all = data ?? [];
  const lists: Record<Tab, HelpRequest[]> = {
    open: all.filter((r) => r.status === 'pending' && !r.assignedVolunteerId),
    mine: all.filter((r) => (isAdmin ? r.assignedVolunteerId : r.assignedVolunteerId === myId) && r.status !== 'resolved' && r.status !== 'pending'),
    resolved: all.filter((r) => r.status === 'resolved' && (isAdmin || r.assignedVolunteerId === myId)),
  };

  return (
    <RoleGate allow={['volunteer', 'admin']} message={m.volunteer.accessDenied}>
      <PageHeader title={m.volunteer.title} desc={m.volunteer.desc} />
      {isDemo && <Notice tone="warning" className="mb-6">{m.admin.demoNotice}</Notice>}
      <div role="tablist" aria-label={m.volunteer.title} className="mb-6 flex flex-wrap gap-2">
        {(Object.keys(lists) as Tab[]).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} aria-controls={`panel-${t}`} id={`tab-${t}`} onClick={() => setTab(t)}
            className={cn('min-h-12 rounded-full border px-5 font-semibold', tab === t ? 'border-navy bg-navy text-white' : 'border-sand-300 bg-white text-navy')}>
            {m.volunteer.tabs[t]} <span className="ms-1 opacity-75">({lists[t].length})</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {loading && !data ? <p className="text-muted">{m.common.loading}</p>
          : error ? <Notice tone="danger">{m.common.errorGeneric}</Notice>
          : lists[tab].length === 0 ? <p className="rounded-lg border border-dashed border-sand-300 bg-white p-6 text-muted">{m.volunteer.empty}</p>
          : <ul className="space-y-4">{lists[tab].map((r) => <RequestItem key={r.requestId} r={r} myId={myId} isAdmin={isAdmin} />)}</ul>}
      </div>
    </RoleGate>
  );
}
