'use client';

import type { Connection, Store } from '@/types';

import type { Get, Set } from './types';

export function setters(set: Set, get: Get) {
  return {
    removeConnection: () => {
      const { sync } = get();

      const filtered = sync.connections.filter((item: Connection) => item.id !== sync.id);

      set((state: Store) => {
        state.sync.connections = filtered;
      });

      return filtered;
    },
    setConnection: (item: Connection) => {
      const { sync } = get();

      const all = [...sync.connections];

      const index = all.findIndex((connection: Connection) => connection.id === item.id);

      all[index] = item

      set((state: Store) => {
        state.sync.connections = all;
      });
    },
    setId: (id: string) => {
      set((state: Store) => {
        state.sync.id = id;
      });
    },
  };
};
