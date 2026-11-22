import { useState, type FormEvent } from 'react';
import { reloadTo } from '@/lib/relock';
import { useLang } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Field, Notice, PageHeader, inputClass } from '@/components/ui/misc';

export default function StaffLoginPage() {
  const { m } = useLang();
  const { signInStaff, isDemo } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(false);
    try {
      await signInStaff(email.trim(), password);
      reloadTo('/volunteer'); // full load: the site password is asked again after signing in
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-md">
      <PageHeader title={m.auth.title} desc={m.auth.staffOnly} />
      {isDemo ? <Notice tone="warning">{m.settings.roleNote}</Notice> : (
        <form onSubmit={submit} className="space-y-4 rounded-lg border border-line bg-white p-5">
          <Field label={m.auth.email} htmlFor="email">
            <input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
          </Field>
          <Field label={m.auth.password} htmlFor="password">
            <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
          </Field>
          {error && <Notice tone="danger" role="alert">{m.auth.error}</Notice>}
          <Button type="submit" disabled={busy}>{m.auth.signIn}</Button>
        </form>
      )}
    </div>
  );
}
