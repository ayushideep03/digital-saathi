import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLang } from '@/context/LanguageContext';
import type { Role } from '@/services/data/types';
import { Button } from '@/components/ui/button';
import { Notice } from '@/components/ui/misc';

/** Client-side guard for staff pages. Real enforcement is in firestore.rules. */
export function RoleGate({ allow, message, children }: { allow: Role[]; message: string; children: ReactNode }) {
  const { role, ready, isDemo } = useAuth();
  const { m } = useLang();
  if (!ready) return null;
  if (allow.includes(role)) return <>{children}</>;
  return (
    <div className="mx-auto max-w-xl py-10">
      <Notice tone="warning" title={message}>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button asChild size="sm" variant="secondary"><Link to={isDemo ? '/settings' : '/staff-login'}><Lock className="size-4" aria-hidden /> {isDemo ? m.nav.settings : m.settings.staffSignIn}</Link></Button>
        </div>
      </Notice>
    </div>
  );
}
