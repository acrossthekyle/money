'use client';

import type { Connection, Store } from '@/types';

import type { Get, Set } from './types';

export function setters(set: Set, get: Get) {
  return {
    removeConnection: () => {
      const { connections } = get();

      const filtered = connections.items.filter((item: Connection) => item.id !== connections.id);

      set((state: Store) => {
        state.connections.items = filtered;
      });

      return filtered;
    },
    setConnection: (connection: Connection) => {
      const { connections } = get();

      const all = [...connections.items];

      const index = all.findIndex((item: Connection) => item.id === connection.id);

      all[index] = connection;

      set((state: Store) => {
        state.connections.items = all;
      });
    },
    setId: (id: string) => {
      set((state: Store) => {
        state.connections.id = id;
      });
    },
  };
};
