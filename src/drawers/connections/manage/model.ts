'use client';

import { useStore, useConnectionsAssign, useConnectionsManage, useConnectionsRefresh, useConnectionsType } from '@/hooks';

export function useModel() {
  const { onConnectionsAssign } = useConnectionsAssign();
  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onBackdrop,
    onCancel,
    onClose,
  } = useConnectionsManage();
  const { onConnectionsRefresh } = useConnectionsRefresh();
  const { onConnectionsType } = useConnectionsType();
  const { connections } = useStore();

  const handleOnAssign = () => {
    onConnectionsAssign();
  };

  const handleOnDone = () => {
    connections.setId('');

    onClose();
  };

  const handleOnType = () => {
    onConnectionsType();
  };

  const handleOnSync = () => {
    onConnectionsRefresh();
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
