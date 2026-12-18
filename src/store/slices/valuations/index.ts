'use client';

import type { Valuation } from '@/types';

import { actions } from './actions';
import { getters } from './getters';
import { setters } from './setters';
import type { Get, Set } from './types';

export const createValuationsSlice = (
  set: Set,
  get: Get,
  initialValuations: Valuation[],
) => {
  return {
    valuations: {
      isSyncing: false,
      items: initialValuations,
      ...actions(set),
      ...setters(set, get),
      ...getters(get),
    },
  };
};
