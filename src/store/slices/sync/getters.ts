'use client';

import type { Connection } from '@/types';

import type { Get } from './types';

export function getters(get: Get) {
  return {
    selectCanSync: () => {
      return get().sync.connections.length > 0;
    },
    selectConnected: () => {
      const { sync } = get();

      let connected: string[] = [];

      sync.connections.forEach((connection) => {
        connected = [...connected, ...connection.holdings];
      });

      return connected;
    },
    selectConnection: () => {
      const { sync } = get();

      return sync.connections.find((item: Connection) => item.id === sync.id);
    },
    selectConnections: () => {
      return get().sync.connections;
    },
    selectId: () => {
      return get().sync.id;
    },
  };
};
