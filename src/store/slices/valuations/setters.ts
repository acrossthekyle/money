'use client';

import type { Store, Valuation } from '@/types';

import type { Set } from './types';

export function setters(set: Set) {
  return {
    set: (valuations: Valuation[]) => {
      set((state: Store) => {
        state.valuations.items = valuations;
      });
    },
  };
};
