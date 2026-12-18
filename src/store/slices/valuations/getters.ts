'use client';

import type { Valuation } from '@/types';

import type { Get } from './types';

export function getters(get: Get) {
  return {
    selectValuation: () => {
      const { holdings, valuations } = get();

      return valuations.items.find((item: Valuation) => item.parent === holdings.selectId());
    },
    selectIsSyncing: () => {
      return get().valuations.isSyncing;
    },
  };
};
