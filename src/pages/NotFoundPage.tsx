import { Link } from 'react-router-dom';
import { useLang } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/ui/misc';

export default function NotFoundPage() {
  const { m } = useLang();
  return (
    <div>
      <PageHeader title={m.notFound.title} desc={m.notFound.desc} />
      <Button asChild><Link to="/">{m.notFound.home}</Link></Button>
    </div>
  );
}
