'use client';

import type { Connection } from '@/types';

import type { Get } from './types';

export function getters(get: Get) {
  return {
    selectCanSync: () => {
      return get().connections.items.length > 0;
    },
    selectConnected: () => {
      const { connections } = get();

      let connected: string[] = [];

      connections.items.forEach((item: Connection) => {
        connected = [...connected, ...item.holdings];
      });

      return connected;
    },
    selectConnection: () => {
      const { connections } = get();

      return connections.items.find((item: Connection) => item.id === connections.id);
    },
    selectConnections: () => {
      return get().connections.items;
    },
    selectId: () => {
      return get().connections.id;
    },
  };
};
