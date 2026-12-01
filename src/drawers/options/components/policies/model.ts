'use client';

import { usePolicies } from '@/hooks';

export function useModel() {
  const { onPolicies } = usePolicies();

  const handleOnClick = () => {
    onPolicies();
  };

  return {
    handleOnClick,
  };
}
