/**
 * The pretend-phone screens for each "Learn by Doing" exercise.
 * `step` is the index of the current step; each screen shows what a real phone
 * would show at that point. Every word on screen is in the selected language
 * (see content/practiceText.ts).
 */
import { useEffect, useState, type ReactNode } from 'react';
import {
  Phone, Contact, MessageCircle, Camera, Settings, Play, IndianRupee, Image as ImageIcon, QrCode, Bell, ShieldCheck,
  CheckCircle2, Plus, Search, Send, CheckCheck, Download, Star, Monitor, Type, ChevronRight, User, Ban, X,
} from 'lucide-react';
import { AppBar, AppIcon, HomeScreen, Keypad, Tap, hintClass, usePractice } from './kit';
import type { PracticeSim } from '@/content/practice';
import { pt, type PTKey } from '@/content/practiceText';
import { useLang } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import { digitsOf } from '@/lib/digits';

/** Practice label in the selected language. */
function useP() {
  const { lang } = useLang();
  return (key: PTKey, vars?: Record<string, string | number>) => pt(key, lang, vars);
}

type AppKey = 'phone' | 'contacts' | 'whatsapp' | 'camera' | 'settings' | 'store' | 'upi' | 'gallery';
const APPS: { key: AppKey; label: PTKey; color: string; icon: ReactNode }[] = [
  { key: 'phone', label: 'appPhone', color: 'bg-success', icon: <Phone className="size-7" /> },
  { key: 'contacts', label: 'appContacts', color: 'bg-[#3b6fb6]', icon: <Contact className="size-7" /> },
  { key: 'whatsapp', label: 'appWhatsapp', color: 'bg-[#25a35a]', icon: <MessageCircle className="size-7" /> },
  { key: 'camera', label: 'appCamera', color: 'bg-ink', icon: <Camera className="size-7" /> },
  { key: 'settings', label: 'appSettings', color: 'bg-muted', icon: <Settings className="size-7" /> },
  { key: 'store', label: 'appStore', color: 'bg-white !text-teal ring-1 ring-line', icon: <Play className="size-7 fill-current" /> },
  { key: 'upi', label: 'appUpi', color: 'bg-[#5b3fa6]', icon: <IndianRupee className="size-7" /> },
  { key: 'gallery', label: 'appGallery', color: 'bg-amber', icon: <ImageIcon className="size-7" /> },
];

/** Home screen where only `target` is the right app; any other app counts as a wrong tap. */
function Home({ target, action }: { target: AppKey; action: string }) {
  const p = useP();
  return (
    <HomeScreen>
      {APPS.map((a) => (
        <AppIcon key={a.key} action={action} label={p(a.label)} color={a.color} decorative={a.key !== target}>{a.icon}</AppIcon>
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
  const p = useP();
  const [amount, setAmount] = useState('');
  const [pin, setPin] = useState('');
  if (step === 0) return <Home target="upi" action="open-app" />;
  if (step === 1) {
    return (
      <div>
        <AppBar title={p('appUpi')} color="bg-[#5b3fa6]" />
        <div className="grid grid-cols-2 gap-3 p-4">
          <Tap action="scan" className="flex flex-col items-center gap-2 rounded-xl bg-[#efeaf9] p-4 font-bold text-[#5b3fa6]"><QrCode className="size-8" aria-hidden /> {p('scanQr')}</Tap>
          <Tap action="other:contacts" className="flex flex-col items-center gap-2 rounded-xl bg-[#efeaf9] p-4 font-bold text-[#5b3fa6]"><Contact className="size-8" aria-hidden /> {p('payContact')}</Tap>
          <Tap action="other:balance" className="col-span-2 rounded-xl border border-line p-3 font-semibold">{p('checkBalance')}</Tap>
        </div>
        <p className="px-4 text-[0.8125rem] text-muted">{p('recent')}: {p('shop')}, {p('milkDairy')}</p>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div>
        <AppBar title={p('payTitle')} color="bg-[#5b3fa6]" back />
        <Center>
          <span className="flex size-16 items-center justify-center rounded-full bg-[#efeaf9] text-2xl font-bold text-[#5b3fa6]">{p('shop')[0]}</span>
          <div>
            <p className="text-[0.8125rem] text-muted">{p('payingTo')}</p>
            <p className="text-lg font-bold">{p('shop')}</p>
            <p className="flex items-center justify-center gap-1 text-[0.8125rem] text-success"><ShieldCheck className="size-4" aria-hidden /> {p('verified')} · <span dir="ltr">sharmastore@upi</span></p>
          </div>
          <Tap action="name-ok" className={cn(btn, 'bg-[#5b3fa6] text-white')}>{p('nameOk')}</Tap>
          <Tap action="name-wrong" className={cn(btn, 'border border-line')}>{p('nameWrong')}</Tap>
        </Center>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="flex min-h-full flex-col">
        <AppBar title={p('shop')} color="bg-[#5b3fa6]" back />
        <div className="flex flex-1 flex-col items-center justify-center p-4">
          <p className="text-[0.8125rem] text-muted">{p('enterAmount')}</p>
          <p className="text-4xl font-bold" aria-live="polite" dir="ltr">₹{amount || '0'}</p>
        </div>
        <Tap action="amount" value={amount} className={cn('mx-3 mb-2 min-h-12 rounded-lg font-bold', amount ? 'bg-[#5b3fa6] text-white' : 'bg-sand text-muted')}>{p('proceed')}</Tap>
        <Keypad onKey={(k) => setAmount((a) => (k === '⌫' ? a.slice(0, -1) : (a + k).slice(0, 5)))} okAction={() => act('amount', amount)} highlightOk={false} okLabel={p('ok')} />
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="flex min-h-full flex-col">
        <div className="bg-[#1f2a44] p-4 text-white">
          <p className="text-[0.8125rem] opacity-80">{p('shop')} · ₹50</p>
          <p className="font-bold">{p('enterPin')}</p>
        </div>
        <p className="m-3 rounded-md bg-amber-50 p-2 text-center text-[0.8125rem] font-bold text-[#6b4510]">{p('practicePin')}</p>
        <div className="flex flex-1 items-center justify-center gap-3" dir="ltr" aria-label={p('digitsEntered', { n: pin.length })}>
          {[0, 1, 2, 3].map((i) => <span key={i} className={cn('size-4 rounded-full border-2 border-ink', i < pin.length && 'bg-ink')} />)}
        </div>
        <Keypad onKey={(k) => setPin((v) => (k === '⌫' ? v.slice(0, -1) : (v + k).slice(0, 4)))} okAction={() => act('pin', pin)} highlightOk={hint === 'pin'} />
      </div>
    );
  }
  return (
    <Center>
      <CheckCircle2 className="size-20 text-success" aria-hidden />
      <p className="text-xl font-bold">{p('paid', { amount: 50 })}</p>
      <p className="text-muted">{p('toShop', { name: p('shop') })}<br />{p('upiRef')}: <span dir="ltr">4021 8890 1122</span> ({p('practice')})</p>
      <Tap action="done" className={cn(btn, 'bg-[#5b3fa6] text-white')}>{p('done')}</Tap>
    </Center>
  );
}

/* ---------------- UPI: fake "receive money" request ---------------- */
function UpiReceive({ step }: { step: number }) {
  const p = useP();
  if (step === 0) {
    return (
      <div className="min-h-full bg-gradient-to-b from-softblue to-teal-50 p-3">
        <Tap action="open-request" className="flex w-full items-start gap-3 rounded-xl bg-white p-3 text-start shadow-raised">
          <Bell className="mt-0.5 size-5 shrink-0 text-[#5b3fa6]" aria-hidden />
          <span><span className="block text-[0.8125rem] font-bold">{p('appUpi')} · {p('now')}</span><span className="block">{p('requestFrom', { name: p('lucky') })}</span></span>
        </Tap>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div>
        <AppBar title={p('paymentRequest')} color="bg-[#5b3fa6]" back />
        <Center>
          <p className="text-[0.8125rem] text-muted">{p('isRequesting', { name: p('lucky') })}</p>
          <p className="text-4xl font-bold" dir="ltr">₹2,000</p>
          <p className="rounded-md bg-sand p-3 text-[0.875rem]">{p('requestMsg')}</p>
          <Tap action="pay" className={cn(btn, 'bg-[#5b3fa6] text-white')}>{p('payBtn')} ₹2,000</Tap>
          <Tap action="decline" className={cn(btn, 'border-2 border-danger text-danger')}>{p('decline')}</Tap>
        </Center>
      </div>
    );
  }
  if (step === 2) {
    return (
      <Center>
        <X className="size-14 text-danger" aria-hidden />
        <p className="text-lg font-bold">{p('declined')}</p>
        <p className="text-muted">{p('noMoney')}</p>
        <Tap action="block" className={cn(btn, 'flex items-center justify-center gap-2 bg-danger text-white')}><Ban className="size-5" aria-hidden /> {p('blockReport')}</Tap>
        <Tap action="other:close" className={cn(btn, 'border border-line')}>{p('close')}</Tap>
      </Center>
    );
  }
  return (
    <Center>
      <ShieldCheck className="size-20 text-success" aria-hidden />
      <p className="text-lg font-bold">{p('blocked')}</p>
      <Tap action="done" className={cn(btn, 'bg-navy text-white')}>{p('finish')}</Tap>
    </Center>
  );
}

/* ---------------- Save a contact ---------------- */
function AddContact({ step }: { step: number }) {
  const { act, hint } = usePractice();
  const p = useP();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  if (step === 0) return <Home target="contacts" action="open-app" />;
  if (step === 1) {
    return (
      <div className="relative min-h-full">
        <AppBar title={p('appContacts')} color="bg-[#3b6fb6]" />
        <div className="divide-y divide-line">
          {(['anita', 'clinic', 'milkDairy'] as const).map((k) => (
            <div key={k} className="flex items-center gap-3 px-4 py-3"><span className="flex size-9 items-center justify-center rounded-full bg-softblue font-bold text-navy">{p(k)[0]}</span>{p(k)}</div>
          ))}
        </div>
        <Tap action="create" aria-label={p('createContact')} className="absolute bottom-5 end-5 flex size-14 items-center justify-center rounded-full bg-[#3b6fb6] text-white shadow-raised"><Plus className="size-7" aria-hidden /></Tap>
      </div>
    );
  }
  if (step === 2 || step === 3) {
    const onName = step === 2;
    return (
      <div className="flex min-h-full flex-col">
        <AppBar title={p('createContact')} color="bg-[#3b6fb6]" back />
        <div className="space-y-4 p-4">
          <label className="block">
            <span className="text-[0.8125rem] font-semibold text-muted">{p('name')}</span>
            <input value={name} onChange={(e) => setName(e.target.value)} disabled={!onName} placeholder={p('name')}
              className={cn('mt-1 w-full rounded-md border border-line px-3 py-2 text-base', hintClass(onName && hint === 'name'))} />
          </label>
          <label className="block">
            <span className="text-[0.8125rem] font-semibold text-muted">{p('phone')}</span>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} disabled={onName} inputMode="numeric" placeholder={p('phone')} dir="ltr"
              className={cn('mt-1 w-full rounded-md border border-line px-3 py-2 text-base', hintClass(!onName && hint === 'phone'))} />
          </label>
          <button type="button" onClick={() => act(onName ? 'name' : 'phone', onName ? name : phone)} className={cn(btn, 'bg-[#3b6fb6] text-white')}>{p('next')}</button>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div>
        <div className="flex items-center justify-between bg-[#3b6fb6] px-4 py-3 text-white">
          <span className="font-bold">{p('createContact')}</span>
          <Tap action="save" className="rounded-md bg-white px-4 py-1.5 font-bold text-[#3b6fb6]">{p('save')}</Tap>
        </div>
        <div className="space-y-2 p-4"><p><b>{p('name')}:</b> {name || p('ramesh')}</p><p><b>{p('phone')}:</b> <span dir="ltr">{phone || '98765 43210'}</span></p></div>
      </div>
    );
  }
  return (
    <Center>
      <span className="flex size-20 items-center justify-center rounded-full bg-softblue text-3xl font-bold text-navy"><User className="size-10" aria-hidden /></span>
      <p className="text-xl font-bold">{name || p('ramesh')}</p>
      <p className="text-muted"><span dir="ltr">{phone || '98765 43210'}</span> · {p('saved')}</p>
      <Tap action="done" className={cn(btn, 'bg-[#3b6fb6] text-white')}>{p('finish')}</Tap>
    </Center>
  );
}

/* ---------------- WhatsApp message ---------------- */
function WhatsAppMessage({ step }: { step: number }) {
  const { act, hint } = usePractice();
  const p = useP();
  const [text, setText] = useState('');
  const [sent, setSent] = useState('');
  if (step === 0) return <Home target="whatsapp" action="open-app" />;
  if (step === 1) {
    return (
      <div>
        <AppBar title={p('appWhatsapp')} color="bg-[#1f7a4d]" />
        <div className="divide-y divide-line">
          {(['familyGroup', 'rohit', 'anita'] as const).map((k) => (
            <Tap key={k} action={k === 'rohit' ? 'open-chat' : `other:${k}`} className="flex w-full items-center gap-3 px-4 py-3 text-start">
              <span className="flex size-10 items-center justify-center rounded-full bg-[#dcf3e5] font-bold text-[#1f7a4d]">{p(k)[0]}</span>
              <span><span className="block font-semibold">{p(k)}</span><span className="block text-[0.8125rem] text-muted">{p('tapToOpen')}</span></span>
            </Tap>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex min-h-full flex-col bg-[#efe7dc]">
      <AppBar title={p('rohit')} color="bg-[#1f7a4d]" back />
      <div className="flex-1 space-y-2 p-3">
        <p className="max-w-[75%] rounded-lg bg-white p-2 shadow-soft">{p('howAreYou')}</p>
        {sent && (
          <p className="ms-auto max-w-[75%] rounded-lg bg-[#d9fdd3] p-2 text-end shadow-soft">
            {sent} <CheckCheck className="inline size-4 text-[#34b7f1]" aria-label={p('read')} />
          </p>
        )}
      </div>
      {step === 2 && (
        <form className="flex items-center gap-2 p-2" onSubmit={(e) => { e.preventDefault(); act('send', text); if (text.trim()) setSent(text.trim()); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={p('message')} aria-label={p('message')}
            className={cn('min-h-11 flex-1 rounded-full bg-white px-4', hintClass(hint === 'send' && !text))} />
          <button type="submit" aria-label={p('send')} className={cn('flex size-11 items-center justify-center rounded-full bg-[#1f7a4d] text-white', hintClass(hint === 'send' && !!text))}>
            <Send className="size-5 rtl:-scale-x-100" aria-hidden />
          </button>
        </form>
      )}
      {step === 3 && <Tap action="done" className={cn(btn, 'm-3 w-auto bg-[#1f7a4d] text-white')}>{p('finish')}</Tap>}
    </div>
  );
}

/* ---------------- Install an app ---------------- */
function InstallApp({ step }: { step: number }) {
  const { act, hint } = usePractice();
  const p = useP();
  const [q, setQ] = useState('');
  if (step === 0) return <Home target="store" action="open-store" />;
  if (step === 1) {
    return (
      <div>
        <form className="flex items-center gap-2 border-b border-line p-3" onSubmit={(e) => { e.preventDefault(); act('search', q); }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={p('searchApps')} aria-label={p('searchApps')}
            className={cn('min-h-11 flex-1 rounded-full bg-sand px-4', hintClass(hint === 'search'))} />
          <button type="submit" aria-label={p('search')} className="flex size-11 items-center justify-center rounded-full bg-teal text-white"><Search className="size-5" aria-hidden /></button>
        </form>
        <p className="p-4 text-muted">{p('suggested')}</p>
      </div>
    );
  }
  const apps = [
    { a: 'other:fake', name: p('fakeApp'), by: p('fakeBy'), rating: '3.1', dl: '10K+' },
    { a: 'pick-official', name: p('officialApp'), by: p('officialBy'), rating: '4.3', dl: '100M+' },
  ];
  if (step === 2) {
    return (
      <div>
        <div className="border-b border-line p-3 font-semibold">{p('resultsFor', { q: p('digilocker') })}</div>
        {apps.map((x) => (
          <Tap key={x.a} action={x.a} className="flex w-full items-center gap-3 border-b border-line p-3 text-start">
            <span className="flex size-12 items-center justify-center rounded-xl bg-softblue text-navy"><ShieldCheck className="size-7" aria-hidden /></span>
            <span className="flex-1">
              <span className="block font-bold">{x.name}</span>
              <span className="block text-[0.8125rem] text-muted">{x.by}</span>
              <span className="flex items-center gap-1 text-[0.8125rem]"><span dir="ltr">{x.rating}</span> <Star className="size-3 fill-current" aria-hidden /> · {p('downloads', { n: x.dl })}</span>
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
        <div><p className="text-lg font-bold">{p('officialApp')}</p><p className="text-[0.8125rem] text-success">{p('officialBy')}</p><p className="text-[0.8125rem] text-muted"><span dir="ltr">4.3 ★</span> · {p('downloads', { n: '100M+' })}</p></div>
      </div>
      {step === 3 && <Tap action="install" className={cn(btn, 'mt-6 flex items-center justify-center gap-2 bg-teal text-white')}><Download className="size-5" aria-hidden /> {p('install')}</Tap>}
      {step === 4 && (
        <>
          <p className="mt-6 text-center text-[0.875rem] text-success">{p('installed')}</p>
          <button type="button" onClick={() => act('open')} className={cn(btn, 'mt-2 bg-teal text-white', hintClass(hint === 'open'))}>{p('open')}</button>
        </>
      )}
    </div>
  );
}

/* ---------------- Font size ---------------- */
function FontSize({ step }: { step: number }) {
  const { act, hint } = usePractice();
  const p = useP();
  const [size, setSize] = useState(1);
  if (step === 0) return <Home target="settings" action="open-settings" />;
  if (step === 1 || step === 2) {
    const rows: { a: string; l: PTKey; icon?: ReactNode }[] = step === 1
      ? [{ a: 'other:wifi', l: 'wifi' }, { a: 'other:sound', l: 'sound' }, { a: 'display', l: 'display', icon: <Monitor className="size-5" aria-hidden /> }, { a: 'other:battery', l: 'battery' }]
      : [{ a: 'other:brightness', l: 'brightness' }, { a: 'font', l: 'fontSize', icon: <Type className="size-5" aria-hidden /> }, { a: 'other:dark', l: 'darkMode' }];
    return (
      <div>
        <AppBar title={step === 1 ? p('appSettings') : p('display')} color="bg-ink" back={step === 2} />
        <div className="divide-y divide-line">
          {rows.map((r) => (
            <Tap key={r.a} action={r.a} className="flex w-full items-center gap-3 px-4 py-4 text-start">
              {r.icon ?? <Settings className="size-5 text-muted" aria-hidden />}<span className="flex-1">{p(r.l)}</span><ChevronRight className="size-4 text-muted rtl:-scale-x-100" aria-hidden />
            </Tap>
          ))}
        </div>
      </div>
    );
  }
  const px = [13, 15, 18, 21, 24][size];
  return (
    <div className="flex min-h-full flex-col">
      <AppBar title={p('fontSize')} color="bg-ink" back />
      <div className="flex-1 p-4">
        <p className="rounded-lg bg-sand p-3" style={{ fontSize: px }}>{p('sampleText')}</p>
        <div className="mt-6 flex items-center justify-between gap-3" dir="ltr">
          <button type="button" aria-label={p('smaller')} onClick={() => setSize((s) => Math.max(0, s - 1))} className="flex size-14 items-center justify-center rounded-full border border-line text-sm font-bold">A−</button>
          <div className="flex flex-1 gap-1" aria-hidden>{[0, 1, 2, 3, 4].map((i) => <span key={i} className={cn('h-2 flex-1 rounded-full', i <= size ? 'bg-teal' : 'bg-sand')} />)}</div>
          <button type="button" aria-label={p('bigger')}
            onClick={() => { const n = Math.min(4, size + 1); setSize(n); if (step === 3 && n >= 3) act('bigger'); }}
            className={cn('flex size-14 items-center justify-center rounded-full bg-teal text-xl font-bold text-white', hintClass(hint === 'bigger'))}>A+</button>
        </div>
      </div>
      {step === 4 && <Tap action="done" className={cn(btn, 'm-3 w-auto bg-ink text-white')}>{p('done')}</Tap>}
    </div>
  );
}

/* ---------------- Online form ---------------- */
const DISTRICTS: { value: string; label: PTKey }[] = [
  { value: 'Dehradun', label: 'dehradun' },
  { value: 'Haridwar', label: 'haridwar' },
  { value: 'Nainital', label: 'nainital' },
  { value: 'Pauri Garhwal', label: 'pauri' },
  { value: 'Tehri Garhwal', label: 'tehri' },
];

function OnlineForm({ step }: { step: number }) {
  const { act, hint } = usePractice();
  const p = useP();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [district, setDistrict] = useState('');
  const [agree, setAgree] = useState(false);
  // If a field was already filled before its step came up, accept it as soon as the step begins.
  useEffect(() => {
    if (step === 1 && digitsOf(mobile).length === 10) act('mobile', digitsOf(mobile));
    else if (step === 2 && district) act('district', district);
    else if (step === 3 && agree) act('agree');
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the step changes
  }, [step]);
  if (step === 5) {
    return (
      <Center>
        <CheckCircle2 className="size-16 text-success" aria-hidden />
        <p className="text-lg font-bold">{p('submitted')}</p>
        <p className="rounded-md bg-sand px-3 py-2">{p('ackNo')}<br /><b dir="ltr" className="font-mono">UK-2026-118 524</b> ({p('practice')})</p>
        <Tap action="done" className={cn(btn, 'bg-navy text-white')}>{p('saveReceipt')}</Tap>
      </Center>
    );
  }
  const field = 'mt-1 w-full rounded-md border border-line px-3 py-2 text-base';
  return (
    <div>
      <AppBar title={p('formTitle')} color="bg-navy" />
      <p className="bg-softblue px-4 py-2 text-[0.75rem] text-navy">{p('practiceForm')}</p>
      <form className="space-y-4 p-4" onSubmit={(e) => { e.preventDefault(); act('submit', name.trim().length >= 2 && digitsOf(mobile).length === 10 && district && agree ? 'ok' : ''); }}>
        <label className="block"><span className="text-[0.8125rem] font-semibold">{p('fullName')} *</span>
          <input value={name} onChange={(e) => setName(e.target.value)} onBlur={() => { if (name.trim().length >= 2 && step === 0) act('name', name); }}
            className={cn(field, hintClass(hint === 'name'))} autoComplete="off" />
        </label>
        <label className="block"><span className="text-[0.8125rem] font-semibold">{p('mobile')} *</span>
          <input value={mobile} inputMode="numeric" dir="ltr" onFocus={() => { if (step === 0 && name.trim().length >= 2) act('name', name); }}
            onChange={(e) => { setMobile(e.target.value); if (step === 1 && digitsOf(e.target.value).length === 10) act('mobile', digitsOf(e.target.value)); }}
            className={cn(field, hintClass(hint === 'mobile'))} autoComplete="off" />
        </label>
        <label className="block"><span className="text-[0.8125rem] font-semibold">{p('district')} *</span>
          <select value={district} onChange={(e) => { setDistrict(e.target.value); if (step === 2) act('district', e.target.value); }} className={cn(field, 'bg-white', hintClass(hint === 'district'))}>
            <option value="">{p('selectDistrict')}</option>
            {DISTRICTS.map((d) => <option key={d.value} value={d.value}>{p(d.label)}</option>)}
          </select>
        </label>
        <label className={cn('flex items-start gap-2 rounded-md p-1', hintClass(hint === 'agree'))}>
          <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); if (e.target.checked && step === 3) act('agree'); }} className="mt-1 size-5 accent-teal" />
          <span className="text-[0.875rem]">{p('confirmDetails')}</span>
        </label>
        <button type="submit" className={cn(btn, 'bg-navy text-white', hintClass(hint === 'submit'))}>{p('submit')}</button>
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
  // Accept numbers typed with Devanagari or Urdu digits too.
  const digits = digitsOf(value ?? '');
  if (simId === 'upi-pay' && expect === 'amount') return digits === '50';
  if (simId === 'upi-pay' && expect === 'pin') return digits === '1234';
  if (expect === 'name') return (value ?? '').trim().length >= 2;
  if (expect === 'phone' || expect === 'mobile') return digits.length === 10;
  if (expect === 'send') return (value ?? '').trim().length > 0;
  // DigiLocker typed in English, Hindi/Garhwali or Urdu letters.
  if (expect === 'search') return /digi|डिजी|ڈیجی/i.test(value ?? '');
  if (expect === 'district') return value === 'Haridwar';
  if (expect === 'submit') return value === 'ok';
  return true;
}
