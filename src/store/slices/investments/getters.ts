'use client';

import type { Investment } from '@/types';

import type { Get } from './types';

export function getters(get: Get) {
  return {
    selectInvestments: () => {
      const { holdings, investments } = get();

      return investments.items.filter((item: Investment) => item.parent === holdings.selectId());
    },
    selectInvestment: () => {
      const { investments } = get();

      return investments.items.find((item: Investment) => item.id === investments.id);
    },
    selectId: () => {
      return get().investments.id;
    },
    selectIsSyncing: () => {
      return get().investments.isSyncing;
    },
  };
};
