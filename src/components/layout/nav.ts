import { BookOpen, HandHeart, Home, Mic, ShieldCheck, TrendingUp, Settings, ClipboardList, LayoutDashboard, Compass, Lock, Route, Hand, type LucideIcon } from 'lucide-react';
import type { Messages } from '@/locales/en';
import type { Role } from '@/services/data/types';

export interface NavItem { to: string; label: (m: Messages) => string; icon: LucideIcon; end?: boolean }

export const PRIMARY_NAV: NavItem[] = [
  { to: '/', label: (m) => m.nav.home, icon: Home, end: true },
  { to: '/learn', label: (m) => m.nav.learn, icon: BookOpen },
  { to: '/ask', label: (m) => m.nav.ask, icon: Mic },
  { to: '/safe', label: (m) => m.nav.safe, icon: ShieldCheck },
  { to: '/help', label: (m) => m.nav.help, icon: HandHeart },
];

export function secondaryNav(role: Role): NavItem[] {
  const items: NavItem[] = [
    { to: '/path', label: (m) => m.path.navLabel, icon: Route },
    { to: '/practice', label: (m) => m.practice.title, icon: Hand },
    { to: '/progress', label: (m) => m.nav.progress, icon: TrendingUp },
    { to: '/settings', label: (m) => m.nav.settings, icon: Settings },
  ];
  if (role === 'volunteer' || role === 'admin') items.push({ to: '/volunteer', label: (m) => m.nav.volunteer, icon: ClipboardList });
  if (role === 'admin') items.push({ to: '/admin', label: (m) => m.nav.admin, icon: LayoutDashboard });
  items.push({ to: '/demo', label: (m) => m.nav.demoGuide, icon: Compass }, { to: '/privacy', label: (m) => m.nav.privacy, icon: Lock });
  return items;
}
