import { useRouteError } from 'react-router-dom';
import { useLang } from '@/context/LanguageContext';

/** Friendly screen if a page crashes, instead of a technical error. */
export function RouteError() {
  const error = useRouteError();
  const { m } = useLang();
  console.error(error);
  return (
    <main className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="text-[1.75rem] font-extrabold">{m.common.errorGeneric}</h1>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => window.location.reload()} className="min-h-12 rounded-md bg-navy px-5 font-semibold text-white">{m.common.retry}</button>
        <a href="/" className="inline-flex min-h-12 items-center rounded-md border border-line bg-white px-5 font-semibold text-navy">{m.notFound.home}</a>
      </div>
    </main>
  );
}
