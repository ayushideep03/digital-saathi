/**
 * Vercel Routing Middleware: password-protects the whole site (pages, assets
 * and API routes). See server/siteGate.ts.
 */
import { next } from '@vercel/functions';
import { gate } from './server/siteGate.js';

export const config = { matcher: '/:path*' };

export default async function middleware(request: Request): Promise<Response> {
  return (await gate(request)) ?? next();
}
