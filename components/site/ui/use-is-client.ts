'use client';

import { useSyncExternalStore } from 'react';

const noopSubscribe = () => () => {};

/** false au rendu serveur et pendant l'hydratation, true ensuite. */
export function useIsClient() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
