'use client';

import { useStore } from '@/hooks';

export function useModel() {
  const { date, valuations } = useStore();

  return {
    valuation: valuations.selectValuation(),
    zone: date.zone,
  };
};
