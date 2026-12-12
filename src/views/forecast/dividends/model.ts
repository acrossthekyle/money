'use client';

import { useStore } from '@/hooks';

export function useModel() {
  const { date } = useStore();

  return {
    zone: date.selectZone(),
  };
};
