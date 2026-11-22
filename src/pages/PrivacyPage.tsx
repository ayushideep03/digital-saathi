import { useLang } from '@/context/LanguageContext';
import { PageHeader } from '@/components/ui/misc';

export default function PrivacyPage() {
  const { m } = useLang();
  return (
    <div className="max-w-3xl">
      <PageHeader title={m.privacy.title} desc={m.privacy.intro} />
      <div className="divide-y divide-line rounded-lg border border-line bg-white">
        {m.privacy.sections.map((s) => (
          <section key={s.h} className="p-5 sm:p-6">
            <h2 className="text-[1.25rem] font-bold">{s.h}</h2>
            <p className="mt-2">{s.p}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
