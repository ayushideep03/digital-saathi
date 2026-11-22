import { Link } from 'react-router-dom';
import { useLang } from '@/context/LanguageContext';

export function LogoMark({ className = 'size-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect width="64" height="64" rx="14" fill="#17324D" />
      <path d="M32 12c-11 0-20 7.6-20 17.5 0 5.4 2.7 10.2 7 13.4L17 52l9.6-5.1c1.7.4 3.5.6 5.4.6 11 0 20-7.6 20-17.5S43 12 32 12Z" fill="#FAF8F3" />
      <path d="M32 20.5l9 3.4v6.2c0 5.6-3.8 10.2-9 11.9-5.2-1.7-9-6.3-9-11.9v-6.2l9-3.4Z" fill="#2C8179" />
      <path d="m28 30.8 3 3 5.4-5.6" fill="none" stroke="#FAF8F3" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo() {
  const { m } = useLang();
  return (
    <Link to="/" className="flex items-center gap-3 rounded-md" aria-label={`${m.common.appName} — ${m.nav.home}`}>
      <LogoMark />
      <span className="leading-tight">
        <span lang="en" dir="ltr" className="block text-[1.1875rem] font-extrabold tracking-tight text-navy">Digital Saathi</span>
        <span lang="hi" className="block text-[0.8125rem] font-semibold text-muted">डिजिटल साथी</span>
      </span>
    </Link>
  );
}
