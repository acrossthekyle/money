'use client';

import { usePortfolio, useStore } from '@/hooks';

export function useModel() {
  const { onClose } = usePortfolio();
  const { holdings } = useStore();

  const current = holdings.selectId();
  const items = holdings.selectHoldings();
  const pinned = holdings.selectPinned();

  const handleOnClick = () => {
    onClose();
  };

  return {
    current,
    handleOnClick,
    holdings: items,
    pinned,
  };
}
