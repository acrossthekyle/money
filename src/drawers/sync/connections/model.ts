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

  const { sync } = useStore();

  return {
    connections: sync.selectConnections(),
    instance,
    isActive,
    isBase,
    isDecked,
    onBackdrop,
    onCancel,
    onClose,
  };
}
