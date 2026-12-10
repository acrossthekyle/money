'use client';

import { useSyncManage, useStore } from '@/hooks';
import type { Connection } from '@/types';

export function useModel(connection: Connection) {
  const { onSyncManage } = useSyncManage();
  const { sync } = useStore();

  const handleOnClick = () => {
    sync.setId(connection.id);

    onSyncManage();
  };

  return {
    handleOnClick,
  };
}
