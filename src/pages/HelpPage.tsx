import { useEffect, useState, type FormEvent } from 'react';
import { CalendarDays, CheckCircle2, Loader2, MapPin, Send, Users } from 'lucide-react';
import { placeName } from '@/content/samplePlaces';
import { digitsOf } from '@/lib/digits';
import { useLang } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/hooks/useData';
import { useAction } from '@/hooks/useAction';
import { store } from '@/services/data';
import type { ComfortLevel, ContactPreference, RequestCategory, RequestStatus } from '@/services/data/types';
import { containsSensitiveData } from '@/services/security/scamRules';
import { LANGS } from '@/services/translation';
import type { Lang } from '@/types/content';
import { Button } from '@/components/ui/button';
import { Badge, ChoiceGroup, Field, Notice, PageHeader, SectionTitle, inputClass } from '@/components/ui/misc';
import { VolunteerHelping } from '@/components/illustrations/Scenes';
import { cn, formatDate } from '@/lib/utils';

const CATEGORIES: RequestCategory[] = ['smartphone', 'whatsapp', 'payments', 'government', 'safety', 'other'];
const PHONE_RE = /^[6-9]\d{9}$/;

export const STATUS_TONE: Record<RequestStatus, 'warning' | 'info' | 'teal' | 'success'> = { pending: 'warning', assigned: 'info', in_progress: 'teal', resolved: 'success' };

function ConsentBox({ checked, onChange, error, id }: { checked: boolean; onChange: (v: boolean) => void; error?: string; id: string }) {
  const { m } = useLang();
  return (
    <div>
      <label htmlFor={id} className={cn('flex cursor-pointer gap-3 rounded-md border bg-ivory p-4', error ? 'border-danger' : 'border-sand-300')}>
        <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 size-5 shrink-0 accent-teal" aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
        <span className="text-base">{m.help.consent}</span>
      </label>
      {error && <p id={`${id}-error`} role="alert" className="mt-2 font-semibold text-danger">{error}</p>}
    </div>
  );
}

function RequestForm() {
  const { m, lang } = useLang();
  const { userId } = useAuth();
  const [category, setCategory] = useState<RequestCategory | ''>('');
  const [description, setDescription] = useState('');
  const [level, setLevel] = useState<ComfortLevel | ''>('');
  const [prefLang, setPrefLang] = useState<Lang>(lang);
  useEffect(() => { setPrefLang(lang); }, [lang]);
  const [contact, setContact] = useState<ContactPreference | ''>('');
  const [firstName, setFirstName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const needsContact = contact === 'phone' || contact === 'whatsapp';

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!category) errs.category = m.help.required;
    if (description.trim().length < 5) errs.description = m.help.required;
    else if (containsSensitiveData(description)) errs.description = m.help.describeHint;
    if (!level) errs.level = m.help.required;
    if (!contact) errs.contact = m.help.required;
    if (needsContact) {
      if (!firstName.trim()) errs.firstName = m.help.required;
      if (!PHONE_RE.test(digitsOf(phone).slice(-10))) errs.phone = m.help.phoneInvalid;
      if (!consent) errs.consent = m.help.consentRequired;
    }
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`req-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    if (!userId || state === 'sending') return;
    setState('sending');
    try {
      await store.createHelpRequest(userId, {
        type: 'help', category: category as RequestCategory, description: description.trim().slice(0, 500), level: level as ComfortLevel,
        preferredLanguage: prefLang, contactPreference: contact as ContactPreference,
      }, needsContact ? { firstName: firstName.trim().slice(0, 40), phone: digitsOf(phone).slice(-10), consentAt: new Date().toISOString() } : null);
      setState('sent');
      setCategory(''); setDescription(''); setLevel(''); setContact(''); setFirstName(''); setPhone(''); setConsent(false);
    } catch {
      setState('error');
    }
  };

  if (state === 'sent') {
    return (
      <div className="rounded-lg border border-line bg-white p-6" role="status">
        <Notice tone="success" title={m.help.success} />
        <Button variant="secondary" className="mt-4" onClick={() => setState('idle')}>{m.help.requestTitle}</Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6 rounded-lg border border-line bg-white p-5 sm:p-6">
      <div id="req-category" tabIndex={-1}>
        <ChoiceGroup name="category" legend={m.help.categoryLabel} value={category} onChange={setCategory} columns={2}
          options={CATEGORIES.map((c) => ({ value: c, label: m.help.categories[c] }))} />
        {errors.category && <p role="alert" className="mt-2 font-semibold text-danger">{errors.category}</p>}
      </div>
      <Field label={m.help.describeLabel} hint={m.help.describeHint} error={errors.description} htmlFor="req-description">
        <textarea id="req-description" rows={3} maxLength={500} value={description} onChange={(e) => setDescription(e.target.value)} placeholder={m.help.describePlaceholder}
          className={inputClass} aria-invalid={!!errors.description} aria-describedby="req-description-hint" />
      </Field>
      <div id="req-level" tabIndex={-1}>
        <ChoiceGroup name="level" legend={m.help.levelLabel} value={level} onChange={setLevel} columns={3}
          options={(['new', 'some', 'stuck'] as const).map((l) => ({ value: l, label: m.help.levels[l] }))} />
        {errors.level && <p role="alert" className="mt-2 font-semibold text-danger">{errors.level}</p>}
      </div>
      <ChoiceGroup name="lang" legend={m.help.languageLabel} value={prefLang} onChange={setPrefLang} columns={3}
        options={LANGS.map((l) => ({ value: l, label: m.langNames[l] }))} />
      <div id="req-contact" tabIndex={-1}>
        <ChoiceGroup name="contact" legend={m.help.contactLabel} value={contact} onChange={setContact} columns={3}
          options={(['inPerson', 'phone', 'whatsapp'] as const).map((c) => ({ value: c, label: m.help.contactOptions[c] }))} />
        {errors.contact && <p role="alert" className="mt-2 font-semibold text-danger">{errors.contact}</p>}
      </div>
      {needsContact && (
        <div className="space-y-4 rounded-md bg-softblue p-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={m.help.nameLabel} error={errors.firstName} htmlFor="req-firstName">
              <input id="req-firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} maxLength={40} autoComplete="given-name" className={inputClass} aria-invalid={!!errors.firstName} />
            </Field>
            <Field label={m.help.phoneLabel} error={errors.phone} htmlFor="req-phone">
              <input id="req-phone" type="tel" inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={14} autoComplete="tel-national" className={inputClass} aria-invalid={!!errors.phone} />
            </Field>
          </div>
          <ConsentBox id="req-consent" checked={consent} onChange={setConsent} error={errors.consent} />
        </div>
      )}
      {state === 'error' && <Notice tone="danger" role="alert">{m.common.errorGeneric}</Notice>}
      <Button type="submit" size="lg" disabled={state === 'sending'}><Send className="size-5" aria-hidden /> {m.help.submit}</Button>
    </form>
  );
}

function WorkshopForm() {
  const { m, lang } = useLang();
  const { userId } = useAuth();
  const [place, setPlace] = useState('');
  const [size, setSize] = useState('');
  const [topic, setTopic] = useState<RequestCategory>('safety');
  const [firstName, setFirstName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const action = useAction();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const n = Number(digitsOf(size));
    const errs: Record<string, string> = {};
    if (place.trim().length < 3) errs.place = m.help.required;
    if (!Number.isFinite(n) || n < 3 || n > 300) errs.size = m.help.required;
    if (!firstName.trim()) errs.firstName = m.help.required;
    if (!PHONE_RE.test(digitsOf(phone).slice(-10))) errs.phone = m.help.phoneInvalid;
    if (!consent) errs.consent = m.help.consentRequired;
    setErrors(errs);
    if (Object.keys(errs).length || !userId || action.busy) return;
    const ok = await action.run(() => store.createHelpRequest(userId, {
      type: 'workshop', category: topic, description: `${m.help.workshopTitle}: ${m.help.categories[topic]}`, level: 'some',
      preferredLanguage: lang, contactPreference: 'phone', workshop: { place: place.trim().slice(0, 80), size: n },
    }, { firstName: firstName.trim().slice(0, 40), phone: digitsOf(phone).slice(-10), consentAt: new Date().toISOString() }));
    if (ok) setSent(true);
  };

  if (sent) return <Notice tone="success" title={m.help.workshopSuccess} role="status" />;

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={m.help.workshopPlace} error={errors.place} htmlFor="ws-place">
          <input id="ws-place" value={place} onChange={(e) => setPlace(e.target.value)} maxLength={80} className={inputClass} aria-invalid={!!errors.place} />
        </Field>
        <Field label={m.help.workshopSize} error={errors.size} htmlFor="ws-size">
          <input id="ws-size" type="number" inputMode="numeric" min={3} max={300} value={size} onChange={(e) => setSize(e.target.value)} className={inputClass} aria-invalid={!!errors.size} />
        </Field>
      </div>
      <Field label={m.help.workshopTopic} htmlFor="ws-topic">
        <select id="ws-topic" value={topic} onChange={(e) => setTopic(e.target.value as RequestCategory)} className={inputClass}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{m.help.categories[c]}</option>)}
        </select>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={m.help.nameLabel} error={errors.firstName} htmlFor="ws-name">
          <input id="ws-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} maxLength={40} className={inputClass} aria-invalid={!!errors.firstName} />
        </Field>
        <Field label={m.help.phoneLabel} error={errors.phone} htmlFor="ws-phone">
          <input id="ws-phone" type="tel" inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={14} className={inputClass} aria-invalid={!!errors.phone} />
        </Field>
      </div>
      <ConsentBox id="ws-consent" checked={consent} onChange={setConsent} error={errors.consent} />
      {action.failed && <Notice tone="danger" role="alert">{m.common.errorGeneric}</Notice>}
      {/* Main action of the form: full width, large and high-contrast (white on navy). */}
      <Button type="submit" variant="primary" size="lg" disabled={action.busy} aria-busy={action.busy}
        className="min-h-16 w-full text-[1.1875rem] font-bold ring-2 ring-navy ring-offset-2 disabled:opacity-80">
        {action.busy ? <Loader2 className="size-6 animate-spin" aria-hidden /> : <Users className="size-6" aria-hidden />} {m.help.workshopSubmit}
      </Button>
    </form>
  );
}

function FeedbackForm() {
  const { m } = useLang();
  const { userId } = useAuth();
  const [rating, setRating] = useState<string>('');
  const [comment, setComment] = useState('');
  const [state, setState] = useState<'idle' | 'sent' | 'error'>('idle');
  const [err, setErr] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!rating) { setErr(m.help.required); return; }
    if (!userId) return;
    try {
      await store.addFeedback({ userId, rating: Number(rating), comment: comment.trim().slice(0, 500) });
      setState('sent');
    } catch { setState('error'); }
  };
  if (state === 'sent') return <Notice tone="success" title={m.help.feedbackThanks} role="status" />;
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <ChoiceGroup name="rating" legend={m.help.feedbackRating} value={rating} onChange={(v) => { setRating(v); setErr(''); }} columns={2}
        options={m.help.ratings.map((r, i) => ({ value: String(i + 1), label: r }))} />
      {err && <p role="alert" className="font-semibold text-danger">{err}</p>}
      <Field label={m.help.feedbackComment} htmlFor="fb-comment">
        <textarea id="fb-comment" rows={2} maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} className={inputClass} />
      </Field>
      {state === 'error' && <Notice tone="danger">{m.common.errorGeneric}</Notice>}
      <Button type="submit" variant="secondary">{m.help.feedbackSubmit}</Button>
    </form>
  );
}

export default function HelpPage() {
  const { m, lang } = useLang();
  const { userId } = useAuth();
  const { data: mine } = useData(() => (userId ? store.listMyRequests(userId) : Promise.resolve([])), [userId]);
  const { data: workshops } = useData(() => store.listWorkshops(), []);
  const upcoming = (workshops ?? []).filter((w) => new Date(w.date).getTime() > Date.now()).reverse();

  return (
    <div>
      <div className="grid items-center gap-6 md:grid-cols-[1.5fr_1fr]">
        <PageHeader title={m.help.title} desc={m.help.desc} />
        <VolunteerHelping className="mx-auto mb-8 w-full max-w-[260px]" />
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <section aria-labelledby="req-title">
          <SectionTitle id="req-title">{m.help.requestTitle}</SectionTitle>
          <RequestForm />
        </section>

        <div className="space-y-10">
          <section aria-labelledby="mine-title">
            <SectionTitle id="mine-title">{m.help.myRequests}</SectionTitle>
            {!mine?.length ? <p className="text-muted">{m.help.noRequests}</p> : (
              <ul className="divide-y divide-line rounded-lg border border-line bg-white">
                {mine.map((r) => (
                  <li key={r.requestId} className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-navy">{m.help.categories[r.category]}</span>
                      <Badge tone={STATUS_TONE[r.status]}>{r.status === 'resolved' && <CheckCircle2 className="size-4" aria-hidden />}{m.help.status[r.status]}</Badge>
                    </div>
                    <p className="mt-1 text-base text-muted">{r.description}</p>
                    <p className="mt-1 text-[0.9375rem] text-muted">{m.help.requested.replace('{date}', formatDate(r.createdAt, lang))}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="upcoming-title">
            <SectionTitle id="upcoming-title">{m.help.upcomingTitle}</SectionTitle>
            {!upcoming.length ? <p className="text-muted">{m.help.noUpcoming}</p> : (
              <ul className="space-y-2">
                {upcoming.map((w) => (
                  <li key={w.workshopId} className="flex gap-3 rounded-md border border-line bg-white p-4">
                    <CalendarDays className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden />
                    <span>
                      <span className="block font-bold text-navy">{formatDate(w.date, lang)}</span>
                      <span className="flex items-center gap-1 text-base text-muted"><MapPin className="size-4" aria-hidden /> {placeName(w.location, lang)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-2">
        <section aria-labelledby="ws-title">
          <SectionTitle id="ws-title">{m.help.workshopTitle}</SectionTitle>
          <p className="mb-4 text-muted">{m.help.workshopDesc}</p>
          <WorkshopForm />
        </section>
        <section aria-labelledby="fb-title">
          <SectionTitle id="fb-title">{m.help.feedbackTitle}</SectionTitle>
          <FeedbackForm />
        </section>
      </div>
    </div>
  );
}
