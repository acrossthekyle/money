'use client';

import type { Investment } from '@/types';

import { actions } from './actions';
import { getters } from './getters';
import { setters } from './setters';
import type { Get, Set } from './types';

export const createInvestmentsSlice = (
  set: Set,
  get: Get,
  initialInvestments: Investment[],
) => {
  return {
    investments: {
      id: '',
      isSyncing: false,
      items: initialInvestments,
      ...actions(set),
      ...setters(set, get),
      ...getters(get),
    },
  };
};
