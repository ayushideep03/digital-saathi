import { useCallback, useEffect, useState } from 'react';
import { store } from '@/services/data';

/** Loads data from the store and reloads whenever the store changes. */
export function useData<T>(load: () => Promise<T>, deps: unknown[]): { data: T | undefined; loading: boolean; error: boolean; reload: () => void } {
  const [state, setState] = useState<{ data: T | undefined; loading: boolean; error: boolean }>({ data: undefined, loading: true, error: false });
  const [tick, setTick] = useState(0);
  const reload = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => store.subscribe(reload), [reload]);

  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true }));
    load().then(
      (data) => alive && setState({ data, loading: false, error: false }),
      (err) => { console.error(err); if (alive) setState((s) => ({ ...s, loading: false, error: true })); },
    );
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  return { ...state, reload };
}
