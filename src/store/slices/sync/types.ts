'use client';

import type { StateCreator } from 'zustand';

import type { Store, StoreSyncSlice } from '@/types';

type Slice = StateCreator<Store, [['zustand/immer', never]], [], StoreSyncSlice>;

export type Get = Parameters<Slice>[1];
export type Set = Parameters<Slice>[0];
