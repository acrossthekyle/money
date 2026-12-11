'use client';

import { useMenu, useStore } from '@/hooks';

export function useModel() {
  const { onReset } = useMenu();
  const { holdings } = useStore();

  const current = holdings.selectId();
  const items = holdings.selectHoldings();
  const pinned = holdings.selectPinned();

  const handleOnClick = () => {
    onReset();
  };

  return {
    current,
    handleOnClick,
    holdings: items,
    pinned,
  };
}
