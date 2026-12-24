'use client';

import { useStore } from '@/hooks';

export function useModel() {
  const { date, holdings } = useStore();

  return {
    date: date.select(),
    holding: holdings.selectHolding(),
  };
}
