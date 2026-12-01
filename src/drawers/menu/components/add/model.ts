'use client';

import { useHolding, useMenu, useStore } from '@/hooks';

export function useModel() {
  const { onHolding } = useHolding();
  const { onReset } = useMenu();
  const { holdings } = useStore();

  const handleOnClick = () => {
    holdings.setNullable(true);

    onReset();
    onHolding();
  };

  return {
    handleOnClick,
  };
}
