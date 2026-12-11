'use client';

import { useSyncConnections, useStore } from '@/hooks';

export function useModel() {
  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onBackdrop,
    onCancel,
    onClose,
  } = useSyncConnections();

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
