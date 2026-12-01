'use client';

import { getters } from './getters';
import { setters } from './setters';
import type { Get, Set } from './types';

export const createSyncSlice = (
  set: Set,
  get: Get,
  initialCanSync: boolean,
) => {
  return {
    sync: {
      canSync: initialCanSync,
      ...setters(set),
      ...getters(get),
    },
  };
};
