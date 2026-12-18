'use client';

import type { Store } from '@/types';

import type { Set } from './types';

export function actions(set: Set) {
  return {
    sync: async () => {
      const response = await fetch('/valuations/sync', { method: 'POST' });

      if (response.ok) {
        const data = await response.json();

        set((state: Store) => {
          state.valuations.isSyncing = false;
          state.valuations.items = data.items;
        });
      } else {
        set((state: Store) => {
          state.valuations.isSyncing = false;
        });
      }
    },
  };
};
