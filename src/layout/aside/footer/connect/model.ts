'use client';

import { useConnectionsList } from '@/hooks';

export function useModel() {
  const { onConnectionsList } = useConnectionsList();

  const handleOnClick = async () => {
    onConnectionsList();
  };

  return {
    handleOnClick,
  };
}
