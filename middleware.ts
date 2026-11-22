/**
 * Vercel Routing Middleware: password-protects the whole site (pages, assets
 * and API routes). Every page load asks for the password. See server/siteGate.ts.
 */
import { next } from '@vercel/functions';
import { gate } from './server/siteGate.js';

export const config = { matcher: '/:path*' };

export default async function middleware(request: Request): Promise<Response> {
  const decision = await gate(request);
  if (decision.block) return decision.block;
  return next({
    headers: {
      ...(decision.setCookie ? { 'set-cookie': decision.setCookie } : {}),
      // Never let the browser reuse an unlocked page without asking again.
      'cache-control': 'no-store',
    },
  });
}
