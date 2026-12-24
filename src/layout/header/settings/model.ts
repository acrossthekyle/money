'use client';

import { useOptions } from '@/hooks';

export function useModel() {
  const { onOptions } = useOptions();

  const handleOnClick = () => {
    onOptions();
  };

  return {
    handleOnClick,
  };
}
