'use client';

import { useStore, useSyncAssign, useSyncManage, useSyncRefresh, useSyncType } from '@/hooks';

export function useModel() {
  const { onSyncAssign } = useSyncAssign();
  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onBackdrop,
    onCancel,
    onClose,
  } = useSyncManage();
  const { onSyncRefresh } = useSyncRefresh();
  const { onSyncType } = useSyncType();
  const { connections } = useStore();

  const handleOnAssign = () => {
    onSyncAssign();
  };

  const handleOnDone = () => {
    connections.setId('');

    onClose();
  };

  const handleOnType = () => {
    onSyncType();
  };

  const handleOnSync = () => {
    onSyncRefresh();
  };

  return {
    connection: connections.selectConnection(),
    handleOnAssign,
    handleOnDone,
    handleOnSync,
    handleOnType,
    instance,
    isActive,
    isBase,
    isDecked,
    onBackdrop,
    onCancel,
  };
}
