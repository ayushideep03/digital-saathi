import { useCallback, useState } from 'react';

/**
 * Runs an async action with "busy" and "error" states, so buttons can be
 * disabled while it runs and failures are shown instead of being lost.
 */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const run = useCallback(async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setFailed(false);
    try {
      await fn();
      return true;
    } catch (err) {
      console.error(err);
      setFailed(true);
      return false;
    } finally {
      setBusy(false);
    }
  }, []);
  return { run, busy, failed };
}
