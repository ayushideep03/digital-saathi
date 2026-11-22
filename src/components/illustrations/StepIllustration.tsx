/**
 * Step and lesson illustrations: a simple phone screen in the Digital Saathi
 * style, showing the key icon for that step. Consistent across all lessons.
 */
import {
  AppWindow, Ban, BookOpen, Building2, Camera, CheckCircle2, Contact, FileText, Fingerprint, Globe, KeyRound, Landmark, LayoutGrid,
  Link2, MapPin, MessageCircle, Mic, Navigation, Phone, PhoneOff, Image as ImageIcon, QrCode, Receipt, Search, ShieldCheck, ShieldAlert,
  Ticket, Type, UserCheck, Video, Wallet, Wifi, Lock, FileCheck2, IndianRupee, type LucideIcon,
} from 'lucide-react';
import type { IllustrationKey } from '@/types/content';
import { cn } from '@/lib/utils';

type Tone = 'teal' | 'navy' | 'amber' | 'danger' | 'success';

export const ILLUSTRATIONS: Record<IllustrationKey, { icon: LucideIcon; tone: Tone }> = {
  'phone-home': { icon: LayoutGrid, tone: 'navy' },
  call: { icon: Phone, tone: 'success' },
  contacts: { icon: Contact, tone: 'navy' },
  wifi: { icon: Wifi, tone: 'teal' },
  'text-size': { icon: Type, tone: 'navy' },
  camera: { icon: Camera, tone: 'navy' },
  'app-store': { icon: AppWindow, tone: 'teal' },
  chat: { icon: MessageCircle, tone: 'success' },
  'voice-note': { icon: Mic, tone: 'teal' },
  'video-call': { icon: Video, tone: 'success' },
  'photo-share': { icon: ImageIcon, tone: 'teal' },
  document: { icon: FileText, tone: 'navy' },
  privacy: { icon: Lock, tone: 'navy' },
  block: { icon: Ban, tone: 'danger' },
  upi: { icon: IndianRupee, tone: 'teal' },
  qr: { icon: QrCode, tone: 'navy' },
  'verify-person': { icon: UserCheck, tone: 'success' },
  'payment-status': { icon: Receipt, tone: 'teal' },
  'payment-request': { icon: Wallet, tone: 'amber' },
  warning: { icon: ShieldAlert, tone: 'amber' },
  'gov-locker': { icon: FileCheck2, tone: 'navy' },
  'gov-app': { icon: Landmark, tone: 'navy' },
  'gov-web': { icon: Globe, tone: 'teal' },
  form: { icon: BookOpen, tone: 'navy' },
  pension: { icon: Fingerprint, tone: 'teal' },
  phishing: { icon: ShieldAlert, tone: 'danger' },
  link: { icon: Link2, tone: 'amber' },
  otp: { icon: KeyRound, tone: 'danger' },
  'fake-call': { icon: PhoneOff, tone: 'danger' },
  shield: { icon: ShieldCheck, tone: 'success' },
  map: { icon: MapPin, tone: 'teal' },
  search: { icon: Search, tone: 'navy' },
  ticket: { icon: Ticket, tone: 'teal' },
  nearby: { icon: Navigation, tone: 'teal' },
  official: { icon: Building2, tone: 'navy' },
};

const toneBg: Record<Tone, string> = {
  teal: 'bg-teal-50 text-teal-700', navy: 'bg-softblue text-navy', amber: 'bg-amber-50 text-amber',
  danger: 'bg-danger-50 text-danger', success: 'bg-success-50 text-success',
};

export function illustrationIcon(key: IllustrationKey | undefined): LucideIcon {
  return (key && ILLUSTRATIONS[key]?.icon) || CheckCircle2;
}

/** Small rounded icon tile used in lists. */
export function IconTile({ name, className, size = 'md' }: { name?: IllustrationKey; className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const meta = (name && ILLUSTRATIONS[name]) || { icon: CheckCircle2, tone: 'navy' as Tone };
  const Icon = meta.icon;
  const s = { sm: 'size-10 [&_svg]:size-5', md: 'size-12 [&_svg]:size-6', lg: 'size-16 [&_svg]:size-8' }[size];
  return (
    <span aria-hidden className={cn('inline-flex shrink-0 items-center justify-center rounded-md', toneBg[meta.tone], s, className)}>
      <Icon strokeWidth={2} />
    </span>
  );
}

/** Phone-screen illustration for a lesson or step. */
export function PhoneIllustration({ name, className, label }: { name?: IllustrationKey; className?: string; label?: string }) {
  const meta = (name && ILLUSTRATIONS[name]) || { icon: CheckCircle2, tone: 'navy' as Tone };
  const Icon = meta.icon;
  return (
    <div className={cn('relative flex items-center justify-center', className)} aria-hidden={!label} role={label ? 'img' : undefined} aria-label={label}>
      <div className="absolute inset-x-[8%] bottom-[6%] top-[14%] rounded-[45%] bg-sand" />
      <div className="relative flex h-[88%] aspect-[9/16] flex-col rounded-[18px] border-[5px] border-navy bg-ivory p-2 shadow-soft">
        <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-navy/80" />
        <div className="mb-auto space-y-1.5">
          <div className="h-1.5 w-3/4 rounded-full bg-sand-300" />
          <div className="h-1.5 w-1/2 rounded-full bg-sand-300" />
        </div>
        <div className={cn('mx-auto flex aspect-square w-[62%] items-center justify-center rounded-[28%]', toneBg[meta.tone])}>
          <Icon className="size-[55%]" strokeWidth={1.75} />
        </div>
        <div className="mt-auto space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-sand-300" />
          <div className="h-3 w-full rounded-sm bg-teal/80" />
        </div>
      </div>
    </div>
  );
}
