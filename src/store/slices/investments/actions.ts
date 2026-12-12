'use client';

import type { Store } from '@/types';

import type { Set } from './types';

export function actions(set: Set) {
  return {
    sync: async () => {
      const response = await fetch('/investments/sync', { method: 'POST' });

      if (response.ok) {
        const data = await response.json();

        set((state: Store) => {
          state.investments.isSyncing = false;
          state.investments.items = data.items;
        });
      } else {
        set((state: Store) => {
          state.investments.isSyncing = false;
        });
      }
    },
  };
};
