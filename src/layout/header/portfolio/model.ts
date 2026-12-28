'use client';

import { usePortfolio } from '@/hooks';

export function useModel() {
  const { onPortfolio } = usePortfolio();

  const handleOnClick = () => {
    onPortfolio();
  };

  return {
    handleOnClick,
  };
}
