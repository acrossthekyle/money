'use client';

import { useSyncLink, useStore } from '@/hooks';
import type { DrawerLinkData } from '@/types';

export function useModel() {
  const {
    data,
    instance,
    isActive,
    isBase,
    isDecked,
  } = useSyncLink<DrawerLinkData>();

  const { holdings, sync } = useStore();

  return {
    choices: holdings.select().filter((holding) => {
      return (sync.selectConnection()?.holdings || []).includes(holding.id);
    }),
    instance,
    isActive,
    isBase,
    isDecked,
    unsynced: data?.unsynced || [],
  };
};
