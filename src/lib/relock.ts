/**
 * The site password is checked by the server on every full page load.
 * Phones can bring a page back without loading it again (Back button cache,
 * or returning to the browser from another app), which would skip the check.
 * These helpers force a real reload in those cases, so the password is asked.
 */

/** Returning after this long away counts as opening the site again (long enough to try a step on the real phone and come back). */
const AWAY_MS = 5 * 60_000;

export function enforcePasswordOnReturn() {
  if (typeof window === 'undefined') return;
  // Page restored from the Back/Forward cache: reload so the server asks again.
  window.addEventListener('pageshow', (e) => { if (e.persisted) window.location.reload(); });

  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt >= AWAY_MS) window.location.reload();
  });
}

/** Full page load to `path` (the server asks for the password again). */
export function reloadTo(path: string) {
  window.location.assign(path);
}

/**
 * If the password session ended while the page was open (e.g. the password
 * was changed), API calls return 401 "locked". Reload so the password page
 * appears, instead of features silently failing.
 */
export function reloadWhenLocked() {
  if (typeof window === 'undefined' || !window.fetch) return;
  const original = window.fetch.bind(window);
  let reloading = false;
  window.fetch = async (input, init) => {
    const res = await original(input, init);
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (res.status === 401 && url.includes('/api/') && !url.includes('/api/unlock') && !reloading) {
      const body = (await res.clone().json().catch(() => ({}))) as { error?: string };
      if (body.error === 'locked') { reloading = true; window.location.reload(); }
    }
    return res;
  };
}
