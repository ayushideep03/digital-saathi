/** Small HTTP helpers shared by the serverless functions. */

export function json(data: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });
}

export function clientIp(req: Request): string {
  return (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'local';
}

/**
 * Fixed-window in-memory rate limiter. On serverless platforms each instance
 * has its own memory, so this is best-effort; for strict limits put a shared
 * store (e.g. Upstash Redis / Vercel KV) behind the same interface.
 */
const buckets = new Map<string, { count: number; reset: number }>();
export function rateLimit(key: string, limit: number, windowMs: number): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    if (buckets.size > 5000) for (const [k, v] of buckets) if (v.reset < now) buckets.delete(k);
    return { ok: true, retryAfter: 0 };
  }
  b.count += 1;
  return { ok: b.count <= limit, retryAfter: Math.ceil((b.reset - now) / 1000) };
}

export async function readJson(req: Request, maxBytes = 8_000): Promise<unknown> {
  const text = await req.text();
  if (text.length > maxBytes) throw new Error('too_large');
  return JSON.parse(text);
}

export const LANGS = ['en', 'hi', 'hinglish', 'ur', 'gbm'] as const;
export function isLang(v: unknown): v is (typeof LANGS)[number] {
  return typeof v === 'string' && (LANGS as readonly string[]).includes(v);
}

/** Strip control characters and collapse whitespace. */
export function cleanText(v: unknown, max: number): string | null {
  if (typeof v !== 'string') return null;
  // eslint-disable-next-line no-control-regex -- intentionally strips control characters
  const s = v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim();
  if (!s || s.length > max) return null;
  return s;
}
