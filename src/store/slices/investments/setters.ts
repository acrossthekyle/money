'use client';

import type { Investment, Store } from '@/types';

import type { Get, Set } from './types';

export function setters(set: Set, get: Get) {
  return {
    removeInvestment: () => {
      const { investments } = get();

      const filtered = investments.items.filter((item: Investment) => item.id !== investments.id);

      set((state: Store) => {
        state.investments.items = filtered;
      });

      return filtered;
    },
    set: (investments: Investment[]) => {
      set((state: Store) => {
        state.investments.items = investments;
      });
    },
    setInvestment: (investment: Investment) => {
      const { investments } = get();

      const all = [...investments.items];

      const index = all.findIndex((item: Investment) => item.id === investment.id);

      all[index] = investment;

      set((state: Store) => {
        state.investments.items = all;
      });
    },
    setId: (id: string) => {
      set((state: Store) => {
        state.investments.id = id;
      });
    },
    setIsSyncing: (bool: boolean) => {
      set((state: Store) => {
        state.investments.isSyncing = bool;
      });
    },
  };
};
