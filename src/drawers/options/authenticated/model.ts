'use client';

import { useStore } from '@/hooks';

export function useModel() {
  const { sync } = useStore();

  return {
    canSync: sync.selectCanSync(),
  };
}
