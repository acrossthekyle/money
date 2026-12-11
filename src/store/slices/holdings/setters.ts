'use client';

import type { Holding, Store } from '@/types';

import type { Get, Set } from './types';

export function setters(set: Set, get: Get) {
  return {
    removeHolding: () => {
      const { holdings } = get();

      const filtered = holdings.items.filter((item: Holding) => item.id !== holdings.id);

      set((state: Store) => {
        state.holdings.items = filtered;
      });

      return filtered;
    },
    set: (holdings: Holding[]) => {
      set((state: Store) => {
        state.holdings.items = holdings;
      });
    },
    setHolding: (holding: Holding) => {
      const { holdings } = get();

      const all = [...holdings.items];

      const index = all.findIndex((item: Holding) => item.id === holding.id);

      all[index] = holding;

      set((state: Store) => {
        state.holdings.items = all;
      });
    },
    setId: (id: string) => {
      set((state: Store) => {
        state.holdings.id = id;
      });
    },
    setNullable: (value: boolean) => {
      set((state: Store) => {
        state.holdings.isNullable = value;
      });
    },
    setPinned: (id: string) => {
      set((state: Store) => {
        state.holdings.pinned = id;
      });
    },
  };
};
