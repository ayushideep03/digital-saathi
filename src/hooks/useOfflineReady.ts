import { useEffect, useState } from 'react';

/** True once the service worker controls the page, i.e. lessons are cached for offline use. */
export function useOfflineReady() {
  const [ready, setReady] = useState(() => typeof navigator !== 'undefined' && !!navigator.serviceWorker?.controller);
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    let alive = true;
    navigator.serviceWorker.ready.then(() => alive && setReady(true)).catch(() => {});
    const onChange = () => setReady(!!navigator.serviceWorker.controller);
    navigator.serviceWorker.addEventListener('controllerchange', onChange);
    return () => { alive = false; navigator.serviceWorker.removeEventListener('controllerchange', onChange); };
  }, []);
  return ready;
}
