'use client';

import type { Get } from './types';

export function getters(get: Get) {
  return {
    selectCanSync: () => {
      return get().sync.canSync;
    },
  };
};
