'use client';

import { useConnectionsInvestments } from '@/hooks';

export function useModel() {
  const { onConnectionsInvestments } = useConnectionsInvestments();

  const handleOnClick = () => {
    onConnectionsInvestments();
  };

  return {
    handleOnClick,
  };
}
