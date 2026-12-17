'use client';

import { useConnectionsLink, useStore } from '@/hooks';
import type { DrawerLinkData, Holding } from '@/types';

export function useModel() {
  const {
    data,
    instance,
    isActive,
    isBase,
    isDecked,
  } = useConnectionsLink<DrawerLinkData>();

  const { holdings, connections } = useStore();

  return {
    choices: holdings.selectHoldings().filter((holding: Holding) => {
      return (connections.selectConnection()?.holdings || []).includes(holding.id);
    }),
    instance,
    isActive,
    isBase,
    isDecked,
    unsynced: data?.unsynced || [],
  };
};
