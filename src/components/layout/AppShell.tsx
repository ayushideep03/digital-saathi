import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom';
import { Menu, PhoneCall, WifiOff } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useOnline } from '@/hooks/useOnline';
import { useSpeaker } from '@/hooks/useSpeech';
import { isDemoMode } from '@/services/data';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { DisplaySettings } from './DisplaySettings';
import { PRIMARY_NAV, secondaryNav } from './nav';

function SidebarLink({ to, end, icon: Icon, label, onClick }: { to: string; end?: boolean; icon: React.ComponentType<{ className?: string }>; label: string; onClick?: () => void }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) => cn(
        'flex min-h-12 items-center gap-3 rounded-md px-3 font-semibold transition-colors',
        isActive ? 'bg-navy text-white' : 'text-navy hover:bg-navy-50',
      )}
    >
      <Icon className="size-5 shrink-0" aria-hidden />
      <span>{label}</span>
    </NavLink>
  );
}

function SecondaryLinks({ onNavigate }: { onNavigate?: () => void }) {
  const { m } = useLang();
  const { role } = useAuth();
  return (
    <>
      {secondaryNav(role).map((item) => (
        <SidebarLink key={item.to} to={item.to} icon={item.icon} label={item.label(m)} onClick={onNavigate} />
      ))}
    </>
  );
}

function EmergencyBox() {
  const { m } = useLang();
  return (
    <div className="rounded-md border border-danger/25 bg-danger-50 p-4">
      <p className="text-[0.9375rem] font-semibold text-[#7a2b2b]">{m.emergency.helplineLabel}</p>
      <a href="tel:1930" className="mt-1 inline-flex min-h-11 items-center gap-2 text-[1.5rem] font-extrabold text-danger">
        <PhoneCall className="size-5" aria-hidden /> 1930
      </a>
      <Link to="/safe/emergency" className="mt-1 block text-[0.9375rem] font-semibold text-[#7a2b2b] underline underline-offset-4">{m.emergency.stepsTitle}</Link>
    </div>
  );
}

function MoreMenu() {
  const { m } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="inline-flex size-12 items-center justify-center rounded-md border border-line bg-white text-navy hover:bg-softblue lg:hidden" aria-label={m.nav.more}>
        <Menu className="size-6" aria-hidden />
      </DialogTrigger>
      <DialogContent title={m.nav.more} closeLabel={m.common.close}>
        <nav aria-label={m.nav.more} className="grid gap-1">
          <SecondaryLinks onNavigate={() => setOpen(false)} />
        </nav>
        <div className="mt-4"><EmergencyBox /></div>
      </DialogContent>
    </Dialog>
  );
}

export function AppShell() {
  const { m } = useLang();
  const online = useOnline();
  const location = useLocation();
  const { stop } = useSpeaker();

  // Move focus to the page heading when the route changes. Reading aloud is
  // stopped when LEAVING a page (cleanup), so a new page may start reading.
  useEffect(() => {
    window.scrollTo({ top: 0 });
    // Lazy pages render their heading a moment later, so wait for it (up to 3 s).
    let tries = 0;
    const timer = window.setInterval(() => {
      const h1 = document.querySelector<HTMLElement>('main h1');
      if (h1 || ++tries > 60) {
        window.clearInterval(timer);
        if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
      }
    }, 50);
    return () => { window.clearInterval(timer); stop(); };
  }, [location.pathname, stop]);

  return (
    <div className="min-h-dvh">
      <a href="#main" className="skip-link">{m.nav.skip}</a>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-72 flex-col border-e border-line bg-white px-4 py-5 lg:flex">
        <div className="px-2"><Logo /></div>
        <nav aria-label={m.nav.mainNav} className="mt-8 grid gap-1">
          {PRIMARY_NAV.map((item) => (
            <SidebarLink key={item.to} to={item.to} end={item.end} icon={item.icon} label={item.to === '/ask' ? m.nav.askLong : item.label(m)} />
          ))}
        </nav>
        <div className="my-4 border-t border-line" />
        <nav aria-label={m.nav.more} className="grid gap-1"><SecondaryLinks /></nav>
        <div className="mt-auto pt-4"><EmergencyBox /></div>
      </aside>

      <div className="lg:ps-72">
        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-line bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
          <div className="mx-auto flex h-18 max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="lg:hidden"><Logo /></div>
            <div className="hidden items-center gap-2 lg:flex">
              {isDemoMode && <span className="rounded-sm bg-amber-50 px-2 py-1 text-[0.875rem] font-bold text-[#6b4510]">{m.common.demoBadge}</span>}
            </div>
            <div className="flex items-center gap-2">
              <LanguageSwitcher compact />
              <DisplaySettings />
              <MoreMenu />
            </div>
          </div>
          {!online && (
            <div role="status" className="flex items-center gap-2 border-t border-amber/30 bg-amber-50 px-4 py-2 text-base font-semibold text-[#6b4510] sm:px-6">
              <WifiOff className="size-5 shrink-0" aria-hidden /> {m.common.offline}
            </div>
          )}
        </header>

        <main id="main" className="mx-auto max-w-5xl px-4 pb-32 pt-6 sm:px-6 sm:pt-10 lg:pb-16">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav aria-label={m.nav.mainNav} className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-safe lg:hidden">
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {PRIMARY_NAV.map((item) => {
            const isAsk = item.to === '/ask';
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => cn(
                    'flex min-h-16 flex-col items-center justify-center gap-0.5 px-1 text-[0.8125rem] font-semibold leading-tight',
                    isActive ? 'text-navy' : 'text-muted',
                  )}
                >
                  {({ isActive }) => (
                    <>
                      {isAsk ? (
                        <span className={cn('-mt-6 mb-0.5 flex size-14 items-center justify-center rounded-full border-4 border-white shadow-raised', isActive ? 'bg-navy text-white' : 'bg-teal text-white')}>
                          <item.icon className="size-6" aria-hidden />
                        </span>
                      ) : (
                        <span className={cn('flex h-8 w-12 items-center justify-center rounded-full', isActive && 'bg-navy-50')}>
                          <item.icon className="size-6" aria-hidden />
                        </span>
                      )}
                      <span className="nav-label text-center">{item.label(m)}</span>
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
