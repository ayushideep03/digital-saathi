/**
 * The pretend-phone screens for each "Learn by Doing" exercise.
 * `step` is the index of the current step; each screen shows what a real phone
 * would show at that point. Labels are in English, like on most real phones.
 */
import { useState, type ReactNode } from 'react';
import {
  Phone, Contact, MessageCircle, Camera, Settings, Play, IndianRupee, Image as ImageIcon, QrCode, Bell, ShieldCheck,
  CheckCircle2, Plus, Search, Send, CheckCheck, Download, Star, Monitor, Type, ChevronRight, User, Ban, X,
} from 'lucide-react';
import { AppBar, AppIcon, HomeScreen, Keypad, Tap, hintClass, usePractice } from './kit';
import type { PracticeSim } from '@/content/practice';
import { cn } from '@/lib/utils';

type AppKey = 'phone' | 'contacts' | 'whatsapp' | 'camera' | 'settings' | 'store' | 'upi' | 'gallery';
const APPS: { key: AppKey; label: string; color: string; icon: ReactNode }[] = [
  { key: 'phone', label: 'Phone', color: 'bg-success', icon: <Phone className="size-7" /> },
  { key: 'contacts', label: 'Contacts', color: 'bg-[#3b6fb6]', icon: <Contact className="size-7" /> },
  { key: 'whatsapp', label: 'WhatsApp', color: 'bg-[#25a35a]', icon: <MessageCircle className="size-7" /> },
  { key: 'camera', label: 'Camera', color: 'bg-ink', icon: <Camera className="size-7" /> },
  { key: 'settings', label: 'Settings', color: 'bg-muted', icon: <Settings className="size-7" /> },
  { key: 'store', label: 'Play Store', color: 'bg-white !text-teal ring-1 ring-line', icon: <Play className="size-7 fill-current" /> },
  { key: 'upi', label: 'UPI Pay', color: 'bg-[#5b3fa6]', icon: <IndianRupee className="size-7" /> },
  { key: 'gallery', label: 'Gallery', color: 'bg-amber', icon: <ImageIcon className="size-7" /> },
];

/** Home screen where only `target` is the right app; any other app counts as a wrong tap. */
function Home({ target, action }: { target: AppKey; action: string }) {
  return (
    <HomeScreen>
      {APPS.map((a) => (
        <AppIcon key={a.key} action={action} label={a.label} color={a.color} decorative={a.key !== target}>{a.icon}</AppIcon>
      ))}
    </HomeScreen>
  );
}

function Center({ children }: { children: ReactNode }) {
  return <div className="flex min-h-full flex-col items-center justify-center gap-4 p-6 text-center">{children}</div>;
}

const btn = 'min-h-12 w-full rounded-lg px-4 font-bold';

/* ---------------- UPI: pay a shop ---------------- */
function UpiPay({ step }: { step: number }) {
  const { act, hint } = usePractice();
  const [amount, setAmount] = useState('');
  const [pin, setPin] = useState('');
  if (step === 0) return <Home target="upi" action="open-app" />;
  if (step === 1) {
    return (
      <div>
        <AppBar title="UPI Pay" color="bg-[#5b3fa6]" />
        <div className="grid grid-cols-2 gap-3 p-4">
          <Tap action="scan" className="flex flex-col items-center gap-2 rounded-xl bg-[#efeaf9] p-4 font-bold text-[#5b3fa6]"><QrCode className="size-8" aria-hidden /> Scan QR</Tap>
          <Tap action="other:contacts" className="flex flex-col items-center gap-2 rounded-xl bg-[#efeaf9] p-4 font-bold text-[#5b3fa6]"><Contact className="size-8" aria-hidden /> Pay contact</Tap>
          <Tap action="other:balance" className="col-span-2 rounded-xl border border-line p-3 font-semibold">Check balance</Tap>
        </div>
        <p className="px-4 text-[0.8125rem] text-muted">Recent: Sharma General Store, Milk Dairy</p>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div>
        <AppBar title="Pay" color="bg-[#5b3fa6]" back />
        <Center>
          <span className="flex size-16 items-center justify-center rounded-full bg-[#efeaf9] text-2xl font-bold text-[#5b3fa6]">S</span>
          <div>
            <p className="text-[0.8125rem] text-muted">Paying to</p>
            <p className="text-lg font-bold">Sharma General Store</p>
            <p className="flex items-center justify-center gap-1 text-[0.8125rem] text-success"><ShieldCheck className="size-4" aria-hidden /> Verified merchant · sharmastore@upi</p>
          </div>
          <Tap action="name-ok" className={cn(btn, 'bg-[#5b3fa6] text-white')}>Name is correct</Tap>
          <Tap action="name-wrong" className={cn(btn, 'border border-line')}>Name looks wrong</Tap>
        </Center>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="flex min-h-full flex-col">
        <AppBar title="Sharma General Store" color="bg-[#5b3fa6]" back />
        <div className="flex flex-1 flex-col items-center justify-center p-4">
          <p className="text-[0.8125rem] text-muted">Enter amount</p>
          <p className="text-4xl font-bold" aria-live="polite">₹{amount || '0'}</p>
        </div>
        <Tap action="amount" value={amount} className={cn('mx-3 mb-2 min-h-12 rounded-lg font-bold', amount ? 'bg-[#5b3fa6] text-white' : 'bg-sand text-muted')}>Proceed</Tap>
        <Keypad onKey={(k) => setAmount((a) => (k === '⌫' ? a.slice(0, -1) : (a + k).slice(0, 5)))} okAction={() => act('amount', amount)} highlightOk={false} okLabel="OK" />
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="flex min-h-full flex-col">
        <div className="bg-[#1f2a44] p-4 text-white">
          <p className="text-[0.8125rem] opacity-80">Sharma General Store · ₹50</p>
          <p className="font-bold">ENTER UPI PIN</p>
        </div>
        <p className="m-3 rounded-md bg-amber-50 p-2 text-center text-[0.8125rem] font-bold text-[#6b4510]">PRACTICE PIN: 1 2 3 4 — never your real PIN</p>
        <div className="flex flex-1 items-center justify-center gap-3" aria-label={`${pin.length} of 4 digits entered`}>
          {[0, 1, 2, 3].map((i) => <span key={i} className={cn('size-4 rounded-full border-2 border-ink', i < pin.length && 'bg-ink')} />)}
        </div>
        <Keypad onKey={(k) => setPin((p) => (k === '⌫' ? p.slice(0, -1) : (p + k).slice(0, 4)))} okAction={() => act('pin', pin)} highlightOk={hint === 'pin'} />
      </div>
    );
  }
  return (
    <Center>
      <CheckCircle2 className="size-20 text-success" aria-hidden />
      <p className="text-xl font-bold">₹50 paid</p>
      <p className="text-muted">to Sharma General Store<br />UPI Ref: 4021 8890 1122 (practice)</p>
      <Tap action="done" className={cn(btn, 'bg-[#5b3fa6] text-white')}>Done</Tap>
    </Center>
  );
}

/* ---------------- UPI: fake "receive money" request ---------------- */
function UpiReceive({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="min-h-full bg-gradient-to-b from-softblue to-teal-50 p-3">
        <Tap action="open-request" className="flex w-full items-start gap-3 rounded-xl bg-white p-3 text-left shadow-raised">
          <Bell className="mt-0.5 size-5 shrink-0 text-[#5b3fa6]" aria-hidden />
          <span><span className="block text-[0.8125rem] font-bold">UPI Pay · now</span><span className="block">Payment request from Lucky Rewards: ₹2,000</span></span>
        </Tap>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div>
        <AppBar title="Payment request" color="bg-[#5b3fa6]" back />
        <Center>
          <p className="text-[0.8125rem] text-muted">Lucky Rewards (unknown) is requesting</p>
          <p className="text-4xl font-bold">₹2,000</p>
          <p className="rounded-md bg-sand p-3 text-[0.875rem]">“Congratulations! Enter your UPI PIN to RECEIVE ₹2,000 cashback.”</p>
          <Tap action="pay" className={cn(btn, 'bg-[#5b3fa6] text-white')}>Pay ₹2,000</Tap>
          <Tap action="decline" className={cn(btn, 'border-2 border-danger text-danger')}>Decline</Tap>
        </Center>
      </div>
    );
  }
  if (step === 2) {
    return (
      <Center>
        <X className="size-14 text-danger" aria-hidden />
        <p className="text-lg font-bold">Request declined</p>
        <p className="text-muted">No money was sent.</p>
        <Tap action="block" className={cn(btn, 'flex items-center justify-center gap-2 bg-danger text-white')}><Ban className="size-5" aria-hidden /> Block &amp; report</Tap>
        <Tap action="other:close" className={cn(btn, 'border border-line')}>Close</Tap>
      </Center>
    );
  }
  return (
    <Center>
      <ShieldCheck className="size-20 text-success" aria-hidden />
      <p className="text-lg font-bold">Blocked and reported</p>
      <Tap action="done" className={cn(btn, 'bg-navy text-white')}>Finish</Tap>
    </Center>
  );
}

/* ---------------- Save a contact ---------------- */
function AddContact({ step }: { step: number }) {
  const { act, hint } = usePractice();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  if (step === 0) return <Home target="contacts" action="open-app" />;
  if (step === 1) {
    return (
      <div className="relative min-h-full">
        <AppBar title="Contacts" color="bg-[#3b6fb6]" />
        <div className="divide-y divide-line">
          {['Anita (Daughter)', 'Doctor Clinic', 'Milk Dairy'].map((c) => (
            <div key={c} className="flex items-center gap-3 px-4 py-3"><span className="flex size-9 items-center justify-center rounded-full bg-softblue font-bold text-navy">{c[0]}</span>{c}</div>
          ))}
        </div>
        <Tap action="create" aria-label="Create contact" className="absolute bottom-5 right-5 flex size-14 items-center justify-center rounded-full bg-[#3b6fb6] text-white shadow-raised"><Plus className="size-7" aria-hidden /></Tap>
      </div>
    );
  }
  if (step === 2 || step === 3) {
    const onName = step === 2;
    return (
      <div className="flex min-h-full flex-col">
        <AppBar title="Create contact" color="bg-[#3b6fb6]" back />
        <div className="space-y-4 p-4">
          <label className="block">
            <span className="text-[0.8125rem] font-semibold text-muted">Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} disabled={!onName} placeholder="Name"
              className={cn('mt-1 w-full rounded-md border border-line px-3 py-2 text-base', hintClass(onName && hint === 'name'))} />
          </label>
          <label className="block">
            <span className="text-[0.8125rem] font-semibold text-muted">Phone</span>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} disabled={onName} inputMode="numeric" placeholder="Phone"
              className={cn('mt-1 w-full rounded-md border border-line px-3 py-2 text-base', hintClass(!onName && hint === 'phone'))} />
          </label>
          <button type="button" onClick={() => act(onName ? 'name' : 'phone', onName ? name : phone)} className={cn(btn, 'bg-[#3b6fb6] text-white')}>Next</button>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div>
        <div className="flex items-center justify-between bg-[#3b6fb6] px-4 py-3 text-white">
          <span className="font-bold">Create contact</span>
          <Tap action="save" className="rounded-md bg-white px-4 py-1.5 font-bold text-[#3b6fb6]">Save</Tap>
        </div>
        <div className="space-y-2 p-4"><p><b>Name:</b> {name || 'Ramesh'}</p><p><b>Phone:</b> {phone || '98765 43210'}</p></div>
      </div>
    );
  }
  return (
    <Center>
      <span className="flex size-20 items-center justify-center rounded-full bg-softblue text-3xl font-bold text-navy"><User className="size-10" aria-hidden /></span>
      <p className="text-xl font-bold">{name || 'Ramesh'}</p>
      <p className="text-muted">{phone || '98765 43210'} · Saved</p>
      <Tap action="done" className={cn(btn, 'bg-[#3b6fb6] text-white')}>Finish</Tap>
    </Center>
  );
}

/* ---------------- WhatsApp message ---------------- */
function WhatsAppMessage({ step }: { step: number }) {
  const { act, hint } = usePractice();
  const [text, setText] = useState('');
  const [sent, setSent] = useState('');
  if (step === 0) return <Home target="whatsapp" action="open-app" />;
  if (step === 1) {
    return (
      <div>
        <AppBar title="WhatsApp" color="bg-[#1f7a4d]" />
        <div className="divide-y divide-line">
          {['Family Group', 'Rohit (grandson)', 'Anita (Daughter)'].map((c) => (
            <Tap key={c} action={c.startsWith('Rohit') ? 'open-chat' : `other:${c}`} className="flex w-full items-center gap-3 px-4 py-3 text-left">
              <span className="flex size-10 items-center justify-center rounded-full bg-[#dcf3e5] font-bold text-[#1f7a4d]">{c[0]}</span>
              <span><span className="block font-semibold">{c}</span><span className="block text-[0.8125rem] text-muted">Tap to open chat</span></span>
            </Tap>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex min-h-full flex-col bg-[#efe7dc]">
      <AppBar title="Rohit (grandson)" color="bg-[#1f7a4d]" back />
      <div className="flex-1 space-y-2 p-3">
        <p className="max-w-[75%] rounded-lg bg-white p-2 shadow-soft">Dadi, how are you?</p>
        {sent && (
          <p className="ml-auto max-w-[75%] rounded-lg bg-[#d9fdd3] p-2 text-right shadow-soft">
            {sent} <CheckCheck className="inline size-4 text-[#34b7f1]" aria-label="Read" />
          </p>
        )}
      </div>
      {step === 2 && (
        <form className="flex items-center gap-2 p-2" onSubmit={(e) => { e.preventDefault(); act('send', text); if (text.trim()) setSent(text.trim()); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Message" aria-label="Message"
            className={cn('min-h-11 flex-1 rounded-full bg-white px-4', hintClass(hint === 'send' && !text))} />
          <button type="submit" aria-label="Send" className={cn('flex size-11 items-center justify-center rounded-full bg-[#1f7a4d] text-white', hintClass(hint === 'send' && !!text))}>
            <Send className="size-5" aria-hidden />
          </button>
        </form>
      )}
      {step === 3 && <Tap action="done" className={cn(btn, 'm-3 w-auto bg-[#1f7a4d] text-white')}>Finish</Tap>}
    </div>
  );
}

/* ---------------- Install an app ---------------- */
function InstallApp({ step }: { step: number }) {
  const { act, hint } = usePractice();
  const [q, setQ] = useState('');
  if (step === 0) return <Home target="store" action="open-store" />;
  if (step === 1) {
    return (
      <div>
        <form className="flex items-center gap-2 border-b border-line p-3" onSubmit={(e) => { e.preventDefault(); act('search', q); }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search apps & games" aria-label="Search apps"
            className={cn('min-h-11 flex-1 rounded-full bg-sand px-4', hintClass(hint === 'search'))} />
          <button type="submit" aria-label="Search" className="flex size-11 items-center justify-center rounded-full bg-teal text-white"><Search className="size-5" aria-hidden /></button>
        </form>
        <p className="p-4 text-muted">Suggested for you</p>
      </div>
    );
  }
  const apps = [
    { a: 'other:fake', name: 'Digi Locker Pro – Docs Free', by: 'FastApps Studio', rating: '3.1', dl: '10K+' },
    { a: 'pick-official', name: 'DigiLocker', by: 'National e-Governance Division', rating: '4.3', dl: '100M+' },
  ];
  if (step === 2) {
    return (
      <div>
        <div className="border-b border-line p-3 font-semibold">Results for “DigiLocker”</div>
        {apps.map((x) => (
          <Tap key={x.a} action={x.a} className="flex w-full items-center gap-3 border-b border-line p-3 text-left">
            <span className="flex size-12 items-center justify-center rounded-xl bg-softblue text-navy"><ShieldCheck className="size-7" aria-hidden /></span>
            <span className="flex-1">
              <span className="block font-bold">{x.name}</span>
              <span className="block text-[0.8125rem] text-muted">{x.by}</span>
              <span className="flex items-center gap-1 text-[0.8125rem]">{x.rating} <Star className="size-3 fill-current" aria-hidden /> · {x.dl} downloads</span>
            </span>
          </Tap>
        ))}
      </div>
    );
  }
  return (
    <div className="p-4">
      <div className="flex items-center gap-3">
        <span className="flex size-16 items-center justify-center rounded-2xl bg-softblue text-navy"><ShieldCheck className="size-9" aria-hidden /></span>
        <div><p className="text-lg font-bold">DigiLocker</p><p className="text-[0.8125rem] text-success">National e-Governance Division</p><p className="text-[0.8125rem] text-muted">4.3 ★ · 100M+ downloads</p></div>
      </div>
      {step === 3 && <Tap action="install" className={cn(btn, 'mt-6 flex items-center justify-center gap-2 bg-teal text-white')}><Download className="size-5" aria-hidden /> Install</Tap>}
      {step === 4 && (
        <>
          <p className="mt-6 text-center text-[0.875rem] text-success">Installed</p>
          <button type="button" onClick={() => act('open')} className={cn(btn, 'mt-2 bg-teal text-white', hintClass(hint === 'open'))}>Open</button>
        </>
      )}
    </div>
  );
}

/* ---------------- Font size ---------------- */
function FontSize({ step }: { step: number }) {
  const { act, hint } = usePractice();
  const [size, setSize] = useState(1);
  if (step === 0) return <Home target="settings" action="open-settings" />;
  if (step === 1 || step === 2) {
    const rows = step === 1
      ? [{ a: 'other:wifi', l: 'Wi-Fi' }, { a: 'other:sound', l: 'Sound' }, { a: 'display', l: 'Display', icon: <Monitor className="size-5" aria-hidden /> }, { a: 'other:battery', l: 'Battery' }]
      : [{ a: 'other:brightness', l: 'Brightness' }, { a: 'font', l: 'Font size', icon: <Type className="size-5" aria-hidden /> }, { a: 'other:dark', l: 'Dark mode' }];
    return (
      <div>
        <AppBar title={step === 1 ? 'Settings' : 'Display'} color="bg-ink" back={step === 2} />
        <div className="divide-y divide-line">
          {rows.map((r) => (
            <Tap key={r.a} action={r.a} className="flex w-full items-center gap-3 px-4 py-4 text-left">
              {r.icon ?? <Settings className="size-5 text-muted" aria-hidden />}<span className="flex-1">{r.l}</span><ChevronRight className="size-4 text-muted" aria-hidden />
            </Tap>
          ))}
        </div>
      </div>
    );
  }
  const px = [13, 15, 18, 21, 24][size];
  return (
    <div className="flex min-h-full flex-col">
      <AppBar title="Font size" color="bg-ink" back />
      <div className="flex-1 p-4">
        <p className="rounded-lg bg-sand p-3" style={{ fontSize: px }}>Sample text: Namaste! This is how messages will look.</p>
        <div className="mt-6 flex items-center justify-between gap-3">
          <button type="button" aria-label="Smaller text" onClick={() => setSize((s) => Math.max(0, s - 1))} className="flex size-14 items-center justify-center rounded-full border border-line text-sm font-bold">A−</button>
          <div className="flex flex-1 gap-1" aria-hidden>{[0, 1, 2, 3, 4].map((i) => <span key={i} className={cn('h-2 flex-1 rounded-full', i <= size ? 'bg-teal' : 'bg-sand')} />)}</div>
          <button type="button" aria-label="Bigger text"
            onClick={() => { const n = Math.min(4, size + 1); setSize(n); if (step === 3 && n >= 3) act('bigger'); }}
            className={cn('flex size-14 items-center justify-center rounded-full bg-teal text-xl font-bold text-white', hintClass(hint === 'bigger'))}>A+</button>
        </div>
      </div>
      {step === 4 && <Tap action="done" className={cn(btn, 'm-3 w-auto bg-ink text-white')}>Done</Tap>}
    </div>
  );
}

/* ---------------- Online form ---------------- */
function OnlineForm({ step }: { step: number }) {
  const { act, hint } = usePractice();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [district, setDistrict] = useState('');
  const [agree, setAgree] = useState(false);
  if (step === 5) {
    return (
      <Center>
        <CheckCircle2 className="size-16 text-success" aria-hidden />
        <p className="text-lg font-bold">Application submitted</p>
        <p className="rounded-md bg-sand px-3 py-2 font-mono">Acknowledgement no.<br /><b>UK-2026-118 524</b> (practice)</p>
        <Tap action="done" className={cn(btn, 'bg-navy text-white')}>Save receipt</Tap>
      </Center>
    );
  }
  const field = 'mt-1 w-full rounded-md border border-line px-3 py-2 text-base';
  return (
    <div>
      <AppBar title="Senior Citizen Help Desk – Registration" color="bg-navy" />
      <p className="bg-softblue px-4 py-2 text-[0.75rem] text-navy">Practice form · not a real government website</p>
      <form className="space-y-4 p-4" onSubmit={(e) => { e.preventDefault(); act('submit', name && mobile.replace(/\D/g, '').length === 10 && district && agree ? 'ok' : ''); }}>
        <label className="block"><span className="text-[0.8125rem] font-semibold">Full name *</span>
          <input value={name} onChange={(e) => setName(e.target.value)} onBlur={() => { if (name.trim().length >= 3 && step === 0) act('name', name); }}
            className={cn(field, hintClass(hint === 'name'))} autoComplete="off" />
        </label>
        <label className="block"><span className="text-[0.8125rem] font-semibold">Mobile number *</span>
          <input value={mobile} inputMode="numeric" onFocus={() => { if (step === 0 && name.trim().length >= 3) act('name', name); }}
            onChange={(e) => { setMobile(e.target.value); if (step === 1 && e.target.value.replace(/\D/g, '').length === 10) act('mobile', e.target.value); }}
            className={cn(field, hintClass(hint === 'mobile'))} autoComplete="off" />
        </label>
        <label className="block"><span className="text-[0.8125rem] font-semibold">District *</span>
          <select value={district} onChange={(e) => { setDistrict(e.target.value); if (step === 2) act('district', e.target.value); }} className={cn(field, 'bg-white', hintClass(hint === 'district'))}>
            <option value="">Select district</option>
            {['Dehradun', 'Haridwar', 'Nainital', 'Pauri Garhwal', 'Tehri Garhwal'].map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
        <label className={cn('flex items-start gap-2 rounded-md p-1', hintClass(hint === 'agree'))}>
          <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); if (e.target.checked && step === 3) act('agree'); }} className="mt-1 size-5 accent-teal" />
          <span className="text-[0.875rem]">I confirm the details above are correct.</span>
        </label>
        <button type="submit" className={cn(btn, 'bg-navy text-white', hintClass(hint === 'submit'))}>Submit</button>
      </form>
    </div>
  );
}

export const SCREENS: Record<PracticeSim['id'], (p: { step: number }) => ReactNode> = {
  'upi-pay': UpiPay,
  'upi-receive': UpiReceive,
  'add-contact': AddContact,
  'whatsapp-message': WhatsAppMessage,
  'install-app': InstallApp,
  'font-size': FontSize,
  'online-form': OnlineForm,
};

/** Validates the value reported with an action, where a step needs specific input. */
export function validAction(simId: PracticeSim['id'], expect: string, value?: string): boolean {
  const digits = (value ?? '').replace(/\D/g, '');
  if (simId === 'upi-pay' && expect === 'amount') return digits === '50';
  if (simId === 'upi-pay' && expect === 'pin') return digits === '1234';
  if (expect === 'name') return (value ?? '').trim().length >= 2;
  if (expect === 'phone' || expect === 'mobile') return digits.length === 10;
  if (expect === 'send') return (value ?? '').trim().length > 0;
  if (expect === 'search') return /digi/i.test(value ?? '');
  if (expect === 'district') return value === 'Haridwar';
  if (expect === 'submit') return value === 'ok';
  return true;
}

