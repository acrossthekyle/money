'use client';

import { dateable } from '@/utils';

import type { Get } from './types';

export function getters(get: Get) {
  return {
    select: () => {
      return get().date.value;
    },
    selectPersisted: () => {
      return sessionStorage.getItem('dateable') || dateable(get().date.zone).iso;
    },
    selectZone: () => {
      return get().date.zone;
    },
  };
};
