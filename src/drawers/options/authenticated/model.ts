'use client';

import { useStore } from '@/hooks';

export function useModel() {
  const { connections } = useStore();

  return {
    canSync: connections.selectCanSync(),
  };
}
