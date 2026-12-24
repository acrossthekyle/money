'use client';

import { useHolding, useStore } from '@/hooks';

export function useModel() {
  const { onHolding } = useHolding();

  const { holdings } = useStore();

  const handleOnClick = () => {
    onHolding();
  };

  return {
    handleOnClick,
    holding: holdings.selectHolding(),
  };
}
