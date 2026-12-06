'use client';

import { useSyncExternalStore } from 'react';

/** SSR-safe media query hook (server snapshot = `fallback`). */
export function useMedia(query: string, fallback = false): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', notify);
      return () => mql.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}
