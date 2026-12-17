'use client';

import { useConnectionsManage, useStore } from '@/hooks';
import type { Connection } from '@/types';

export function useModel(connection: Connection) {
  const { onConnectionsManage } = useConnectionsManage();
  const { connections } = useStore();

  const handleOnClick = () => {
    connections.setId(connection.id);

    onConnectionsManage();
  };

  return {
    handleOnClick,
  };
}
