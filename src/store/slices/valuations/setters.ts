'use client';

import type { Holding, Store, Valuation } from '@/types';

import type { Get, Set } from './types';

export function setters(set: Set, get: Get) {
  return {
    set: (valuations: Valuation[]) => {
      const { holdings } = get();

      const outcome = holdings.items.map((holding: Holding) => {
        const found = valuations.find((valuation: Valuation) => {
          return valuation.parent === holding.id;
        });

        if (found) {
          return {
            ...holding,
            balance: found.current,
          };
        }

        return holding;
      });

      set((state: Store) => {
        state.holdings.items = outcome;
        state.valuations.items = valuations;
      });
    },
    setIsSyncing: (bool: boolean) => {
      set((state: Store) => {
        state.valuations.isSyncing = bool;
      });
    },
  };
};
