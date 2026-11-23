import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { isDemoMode } from '@/services/data';
import { fetchHealth } from '@/services/ai/assistantClient';
import { recognizer } from '@/services/speech';
import { PageHeader, Badge } from '@/components/ui/misc';

const LINKS = ['/settings', '/ask', '/ask', '/learn', '/safe/check', '/safe/simulator', '/help', '/progress', '/settings'];

export default function DemoGuidePage() {
  const { m } = useLang();
  const [ai, setAi] = useState<boolean | null>(null);
  useEffect(() => { fetchHealth().then((h) => setAi(!!h?.ai)); }, []);
  return (
    <div className="max-w-3xl">
      <PageHeader title={m.demo.title} desc={m.demo.intro} />
      <div className="mb-8 flex flex-wrap gap-2" aria-label={m.demo.status}>
        <Badge tone={isDemoMode ? 'warning' : 'success'}>{m.settings.dbStatus}: {isDemoMode ? m.settings.notConnected : m.settings.connected}</Badge>
        <Badge tone={ai ? 'success' : 'warning'}>{m.settings.aiStatus}: {ai == null ? m.settings.checking : ai ? m.settings.connected : m.settings.notConnected}</Badge>
        <Badge tone={recognizer.supported ? 'success' : 'warning'}>{m.demo.voiceInput}: {recognizer.supported ? m.settings.connected : m.settings.notConnected}</Badge>
      </div>
      <ol className="space-y-3">
        {m.demo.items.map((it, i) => (
          <li key={it.t}>
            <Link to={LINKS[i]} className="group flex items-start gap-4 rounded-lg border border-line bg-white p-4 hover:border-navy/40">
              <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy font-bold text-white">{i + 1}</span>
              <span className="flex-1">
                <span className="block font-bold text-navy group-hover:underline">{it.t}</span>
                <span className="block text-base text-muted">{it.d}</span>
              </span>
              <ArrowRight className="mt-1 size-5 text-muted rtl:-scale-x-100" aria-hidden />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
