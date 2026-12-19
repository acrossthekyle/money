'use client';

import { useConnectionsValuations } from '@/hooks';

export function useModel() {
  const { onConnectionsValuations } = useConnectionsValuations();

  const handleOnClick = () => {
    onConnectionsValuations();
  };

  return {
    handleOnClick,
  };
}
