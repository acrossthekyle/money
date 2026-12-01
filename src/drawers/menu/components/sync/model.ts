'use client';

import { useSync } from '@/hooks';

export function useModel() {
  const { onSync } = useSync();

  const handleOnClick = async () => {
    onSync();
  };

  return {
    handleOnClick,
  };
}
