'use client';

import { createStore } from 'zustand';
import { immer } from 'zustand/middleware/immer';

import type { Store, StoreData } from '@/types';

import {
  createBudgetsSlice,
  createConnectionsSlice,
  createDateSlice,
  createForecastsSlice,
  createHoldingsSlice,
  createInvestmentsSlice,
  createMenuSlice,
  createRootSlice,
  createValuationsSlice,
} from './slices';

export function create(data: StoreData) {
  return createStore<Store, [['zustand/immer', never]]>(
    immer((set, get) => ({
      ...createBudgetsSlice(set, get, data.budgets),
      ...createConnectionsSlice(set, get, data.connections),
      ...createDateSlice(set, get, data.zone),
      ...createForecastsSlice(set, get),
      ...createHoldingsSlice(set, get, data.holdings, data.pinned),
      ...createInvestmentsSlice(set, get, data.investments),
      ...createMenuSlice(set, get),
      ...createRootSlice(set, get),
      ...createValuationsSlice(set, get, data.valuations)
    })),
  );
};
