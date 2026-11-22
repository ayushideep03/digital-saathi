/** POST /api/unlock — checks the site password and sets the unlock cookie. */
import { clientIp, rateLimit } from '../server/http.js';
import { passwordMatches, safeNext, unlockCookies } from '../server/siteGate.js';

export async function POST(req: Request): Promise<Response> {
  const form = new URLSearchParams(await req.text());
  const next = safeNext(form.get('next'));
  const back = (error: boolean) => {
    const url = new URL(next, 'http://x');
    if (error) url.searchParams.set('error', '1');
    return url.pathname + url.search;
  };

  // Slow down password guessing.
  const rl = rateLimit(`unlock:${clientIp(req)}`, 10, 10 * 60_000);
  if (!rl.ok) return new Response(null, { status: 303, headers: { location: back(true), 'retry-after': String(rl.retryAfter) } });

  if (!passwordMatches((form.get('password') ?? '').trim())) {
    return new Response(null, { status: 303, headers: { location: back(true), 'cache-control': 'no-store' } });
  }
  const secure = new URL(req.url).protocol === 'https:' || req.headers.get('x-forwarded-proto') === 'https';
  const headers = new Headers({ location: back(false), 'cache-control': 'no-store' });
  for (const c of await unlockCookies(secure)) headers.append('set-cookie', c);
  return new Response(null, { status: 303, headers });
}
