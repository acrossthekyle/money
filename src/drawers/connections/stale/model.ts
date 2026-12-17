'use client';

import { useConnectionsList, useConnectionsStale } from '@/hooks';

export function useModel() {
  const { onConnectionsList } = useConnectionsList();

  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onClose,
  } = useConnectionsStale();

  const handleOnConfirm = async () => {
    onClose();

    onConnectionsList();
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
