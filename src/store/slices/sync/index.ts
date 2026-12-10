'use client';

import type { Connection } from '@/types';

import { getters } from './getters';
import { setters } from './setters';
import type { Get, Set } from './types';

export const createSyncSlice = (
  set: Set,
  get: Get,
  initialConnections: Connection[],
) => {
  return {
    sync: {
      connections: initialConnections,
      id: '',
      ...setters(set, get),
      ...getters(get),
    },
  };
};
