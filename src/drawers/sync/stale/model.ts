'use client';

import { useSyncConnections, useSyncStale } from '@/hooks';

export function useModel() {
  const { onSyncConnections } = useSyncConnections();

  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onClose,
  } = useSyncStale();

  const handleOnConfirm = async () => {
    onClose();

    onSyncConnections();
  };

  return {
    handleOnConfirm,
    instance,
    isActive,
    isBase,
    isDecked,
    onClose,
  };
}
