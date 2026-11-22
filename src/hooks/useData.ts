import { useCallback, useEffect, useState } from 'react';
import { store } from '@/services/data';

/**
 * Loads data from the store and reloads whenever the store changes.
 * When the inputs change, it reports "loading" (not the previous result) until
 * the new data arrives, so pages never act on another user's or page's data.
 */
export function useData<T>(load: () => Promise<T>, deps: unknown[]): { data: T | undefined; loading: boolean; error: boolean; reload: () => void } {
  const key = JSON.stringify(deps);
  const [state, setState] = useState<{ key: string; data: T | undefined; loading: boolean; error: boolean }>({ key, data: undefined, loading: true, error: false });
  const [tick, setTick] = useState(0);
  const reload = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => store.subscribe(reload), [reload]);

  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true }));
    load().then(
      (data) => alive && setState({ key, data, loading: false, error: false }),
      (err) => { console.error(err); if (alive) setState({ key, data: undefined, loading: false, error: true }); },
    );
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, tick]);

  if (state.key !== key) return { data: undefined, loading: true, error: false, reload };
  return { data: state.data, loading: state.loading, error: state.error, reload };
}
