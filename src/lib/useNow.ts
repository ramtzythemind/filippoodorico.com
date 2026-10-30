"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Timestamp corrente aggiornato ogni `step` ms.
 * Sul server (e durante l'hydration) vale `null`: così l'HTML statico non
 * "congela" l'età al momento della build e non ci sono mismatch.
 */
export function useNow(step = 1000): number | null {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const id = setInterval(onChange, step);
      return () => clearInterval(id);
    },
    [step],
  );

  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / step) * step,
    () => null,
  );
}
