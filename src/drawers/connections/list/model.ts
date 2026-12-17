'use client';

import { useConnectionsList, useStore } from '@/hooks';

export function useModel() {
  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onBackdrop,
    onCancel,
    onClose,
  } = useConnectionsList();

  const { connections } = useStore();

  return {
    connections: connections.selectConnections(),
    instance,
    isActive,
    isBase,
    isDecked,
    onBackdrop,
    onCancel,
    onClose,
  };
}
