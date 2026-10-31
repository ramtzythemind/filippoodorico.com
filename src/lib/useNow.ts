"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Current timestamp, refreshed every `step` ms.
 * It is `null` on the server (and during hydration), so the static HTML never
 * freezes the age at build time and there are no mismatches.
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
