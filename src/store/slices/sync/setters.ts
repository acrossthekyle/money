'use client';

import type { Store } from '@/types';

import type { Set } from './types';

export function setters(set: Set) {
  return {
    setCanSync: (value: boolean) => {
      set((state: Store) => {
        state.sync.canSync = value;
      });
    },
  };
};
