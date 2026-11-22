/**
 * The site password is checked by the server on every full page load.
 * Phones can bring a page back without loading it again (Back button cache,
 * or returning to the browser from another app), which would skip the check.
 * These helpers force a real reload in those cases, so the password is asked.
 */

/** Returning after this long away counts as opening the site again. */
const AWAY_MS = 60_000;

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
