'use client';

import { useCallback, useContext } from 'react';

import { DrawerContext } from '@/contexts/drawer';

export function useConnectionsType<T = unknown>() {
  const context = useContext(DrawerContext);

  if (context === null) {
    throw new Error('drawer context not ready');
  }

  const instance = useCallback((node: HTMLDialogElement | null) => {
    context.onRegister('sync-type', node);
  }, [context]);

  const handleOnOpen = (data?: T) => {
    context.onDrawer('sync-type', data);
  };

  const stackIndex = context.stack.indexOf('sync-type');
  const isActive = stackIndex !== -1;
  const isBase = stackIndex === 0;
  const isDecked = isActive && stackIndex < context.stack.length - 1;

  return {
    ...context,
    data: context.data as T | null,
    instance,
    isActive,
    isBase,
    isDecked,
    onConnectionsType: handleOnOpen,
  };
}
