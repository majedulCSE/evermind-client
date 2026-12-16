"use client";
import { useEffect, useState } from "react";

/**
 * const { data, loading, error, reload } = useAsync(() => api("/x"), [dep1, dep2]);
 * `loading` is derived (never set synchronously in an effect), safe with React Compiler.
 */
export function useAsync(fn, deps = []) {
  const [state, setState] = useState({ key: null, data: null, error: null });
  const [tick, setTick] = useState(0);
  const key = `${JSON.stringify(deps)}#${tick}`;

  useEffect(() => {
    let cancelled = false;
    Promise.resolve()
      .then(fn)
      .then((data) => !cancelled && setState({ key, data, error: null }))
      .catch((error) => !cancelled && setState({ key, data: null, error }));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const ready = state.key === key;
  return {
    data: ready ? state.data : null,
    error: ready ? state.error : null,
    loading: !ready,
    reload: () => setTick((t) => t + 1),
  };
}
