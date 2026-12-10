'use client';

import { useSyncConnections } from '@/hooks';

export function useModel() {
  const { onSyncConnections } = useSyncConnections();

  const handleOnClick = async () => {
    onSyncConnections();
  };

  return {
    handleOnClick,
  };
}
