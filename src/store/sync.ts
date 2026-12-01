'use client';

import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { useStore } from 'zustand';

import type { Store, StoreData } from '@/types';

import type { StoreApi } from './types';

export function useSync(store: StoreApi, data: StoreData) {
  const params = useParams();

  const holding = (params?.id as string) || '';

  const {
    setUnready,
    selectIsReady,
    syncParams,
  } = useStore(store, (state: Store) => state.root);

  useEffect(() => {
    setUnready();

    syncParams(holding, data.date);
  }, [data.date, holding, syncParams, setUnready]);

  return {
    isReady: selectIsReady(),
  };
};
