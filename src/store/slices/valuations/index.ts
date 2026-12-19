'use client';

import type { Valuation } from '@/types';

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
      items: initialValuations,
      ...setters(set),
      ...getters(get),
    },
  };
};
