'use client';

import { useStore } from '@/hooks';
import { netWorth } from '@/utils';

export function useModel() {
  const { holdings } = useStore();

  const items = holdings.selectHoldings();

  return {
    worth: netWorth(items),
  };
}
