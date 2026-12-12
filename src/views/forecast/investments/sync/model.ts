'use client';

import { useStore } from '@/hooks';

export function useModel() {
  const { investments } = useStore();

  return {
    isSyncing: investments.selectIsSyncing(),
  };
}
