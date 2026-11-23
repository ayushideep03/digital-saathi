/**
 * Site-wide password gate.
 *
 * Every page and API route requires a valid unlock cookie. The password is
 * checked only on the server (it is never sent to the browser bundle).
 * Set SITE_PASSWORD in Vercel to change it; SITE_GATE_SECRET adds a private
 * salt so the cookie value cannot be computed from the password alone.
 * Runs on the Edge runtime (Vercel middleware) and in Node (dev server).
 */

export const GATE_COOKIE = 'ds_gate';
/** One-time ticket that lets exactly one page load through after entering the password. */
export const PASS_COOKIE = 'ds_pass';

const DEFAULT_PASSWORD = '2029';

function password(): string {
  return process.env.SITE_PASSWORD || DEFAULT_PASSWORD;
}

async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Cookie value for the current password; changing the password signs everyone out. */
export function expectedToken(): Promise<string> {
  return sha256Hex(`digital-saathi-gate:${process.env.SITE_GATE_SECRET ?? ''}:${password()}`);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function passwordMatches(input: string): boolean {
  return timingSafeEqual(input, password());
}

function readCookie(header: string | null, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}

async function hasValidCookie(cookieHeader: string | null, name: string): Promise<boolean> {
  const token = readCookie(cookieHeader, name);
  return !!token && timingSafeEqual(token, await expectedToken());
}

/**
 * Cookies set after a correct password:
 *  - ds_gate: session cookie (no expiry date) for scripts, styles and API calls of the open page;
 *  - ds_pass: one-time ticket for the next page load, removed as soon as it is used.
 * A refresh or a newly opened page has no ticket, so the password is asked again.
 */
export async function unlockCookies(secure: boolean): Promise<string[]> {
  const token = await expectedToken();
  const attrs = `Path=/; HttpOnly; SameSite=Lax${secure ? '; Secure' : ''}`;
  return [`${GATE_COOKIE}=${token}; ${attrs}`, `${PASS_COOKIE}=${token}; Max-Age=120; ${attrs}`];
}

export const CLEAR_PASS_COOKIE = `${PASS_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`;

/** Paths that must stay reachable before unlocking. */
/**
 * Reachable without the password. Besides the unlock form, the offline
 * helper's own files (no app content): browsers must always be able to fetch
 * them, or an installed helper can never update itself.
 */
export function isPublicPath(pathname: string): boolean {
  return pathname === '/api/unlock'
    || pathname === '/sw.js'
    || pathname === '/registerSW.js'
    || pathname === '/manifest.webmanifest'
    || pathname === '/offline.html'
    || /^\/workbox-[\w-]+\.js$/.test(pathname);
}

/** Only allow redirects back to a local path. */
export function safeNext(next: string | null): string {
  return next && next.startsWith('/') && !next.startsWith('//') ? next : '/';
}

/** A full page load (typing the URL, refreshing, opening a link). */
function isPageLoad(request: Request, pathname: string): boolean {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  if (pathname.startsWith('/api/')) return false;
  const dest = request.headers.get('sec-fetch-dest');
  if (dest === 'document' || request.headers.get('sec-fetch-mode') === 'navigate') return true;
  // A page load re-sent by a service worker arrives as dest "empty" but still
  // asks for HTML. Scripts, styles and images never ask for text/html.
  if (dest && dest !== 'empty') return false;
  return (request.headers.get('accept') ?? '').includes('text/html');
}

/** Self-contained password page (no external assets, works on slow networks). */
export function gatePage(next: string, error: boolean): Response {
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
  const html = `<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><meta name="theme-color" content="#17324D">
<title>Digital Saathi — Enter password</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px;background:#FAF8F3;color:#1d2733;font-family:Manrope,"Noto Sans Devanagari",system-ui,-apple-system,"Segoe UI",sans-serif;font-size:18px;line-height:1.6}
main{width:100%;max-width:420px;background:#fff;border:1px solid #e2ddd2;border-radius:14px;padding:32px 24px;box-shadow:0 2px 4px rgb(23 50 77/.08),0 8px 24px rgb(23 50 77/.08)}
.brand{display:flex;align-items:center;gap:12px;margin-bottom:24px}.brand b{display:block;color:#17324D;font-size:19px}.brand span{display:block;color:#4f5d6b;font-size:13px}
h1{color:#17324D;font-size:26px;line-height:1.3;margin:0 0 4px}p{margin:0 0 20px;color:#4f5d6b}
label{display:block;font-weight:700;color:#17324D;margin-bottom:8px}
input{width:100%;min-height:56px;border:1px solid #ddd4c4;border-radius:10px;padding:12px 16px;font:inherit;font-size:22px;letter-spacing:.2em}
input:focus{outline:3px solid #2C8179;outline-offset:2px;border-color:#2C8179}
button{margin-top:16px;width:100%;min-height:56px;border:0;border-radius:10px;background:#17324D;color:#fff;font:inherit;font-weight:700;cursor:pointer}button:hover{background:#234766}
button:focus-visible{outline:3px solid #2C8179;outline-offset:3px}
.err{background:#f8eaea;color:#7a2b2b;border:1px solid rgb(181 71 71/.3);border-radius:10px;padding:12px 14px;margin-bottom:16px;font-weight:600}
</style></head><body><main>
<div class="brand"><svg width="44" height="44" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#17324D"/><path d="M32 12c-11 0-20 7.6-20 17.5 0 5.4 2.7 10.2 7 13.4L17 52l9.6-5.1c1.7.4 3.5.6 5.4.6 11 0 20-7.6 20-17.5S43 12 32 12Z" fill="#FAF8F3"/><path d="M32 20.5l9 3.4v6.2c0 5.6-3.8 10.2-9 11.9-5.2-1.7-9-6.3-9-11.9v-6.2l9-3.4Z" fill="#2C8179"/></svg>
<div><b>Digital Saathi</b><span lang="hi">डिजिटल साथी</span></div></div>
<h1>Enter password <span lang="hi" style="display:block;font-size:20px">पासवर्ड डालें</span></h1>
<p>This preview is private. Please enter the password each time you open or refresh the page.</p>
${error ? '<div class="err" role="alert">Wrong password. Please try again. / गलत पासवर्ड, फिर से कोशिश करें।</div>' : ''}
<form method="post" action="/api/unlock">
<input type="hidden" name="next" value="${esc(next)}">
<label for="pw">Password / पासवर्ड</label>
<input id="pw" name="password" type="password" inputmode="numeric" autocomplete="current-password" required autofocus${error ? ' aria-invalid="true"' : ''}>
<button type="submit">Continue / आगे बढ़ें</button>
</form></main></body></html>`;
  return new Response(html, {
    status: 401,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });
}

export interface GateDecision {
  /** Response to send instead of the app, if the request is not allowed. */
  block?: Response;
  /** Set-Cookie header to add to the app's response. */
  setCookie?: string;
}

/** Decide what to do with a request. */
export async function gate(request: Request): Promise<GateDecision> {
  const url = new URL(request.url);
  if (isPublicPath(url.pathname)) return {};
  const cookies = request.headers.get('cookie');

  if (isPageLoad(request, url.pathname)) {
    // Every page load needs a fresh one-time ticket from the password form.
    if (await hasValidCookie(cookies, PASS_COOKIE)) return { setCookie: CLEAR_PASS_COOKIE };
    const next = url.pathname + url.search.replace(/([?&])error=1(&|$)/, '$1').replace(/[?&]$/, '');
    return { block: gatePage(next, url.searchParams.get('error') === '1') };
  }

  // Scripts, styles, images, the service worker and API calls made by an open page.
  if (await hasValidCookie(cookies, GATE_COOKIE)) return {};
  if (url.pathname.startsWith('/api/')) {
    return { block: new Response(JSON.stringify({ error: 'locked' }), { status: 401, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } }) };
  }
  return { block: new Response('Locked', { status: 401, headers: { 'cache-control': 'no-store' } }) };
}
