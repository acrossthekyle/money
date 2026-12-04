'use client';

import { startTransition, useActionState, useEffect } from 'react';

import { pin } from '@/actions/holdings/pin';
import { useStore } from '@/hooks';

export function useModel() {
  const { holdings } = useStore();

  const [response, action] = useActionState(pin, null);

  const pinned = holdings.selectPinned();
  const holding = holdings.selectHolding();

  useEffect(() => {
    if (response) {
      if (response.isSuccess) {
        holdings.setPinned(response.id);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps, @eslint-react/exhaustive-deps
  }, [response]);

  const handleOnChange = () => {
    startTransition(async () => {
      await action({
        id: holding?.id || '',
      });
    });
  };

  return {
    handleOnChange,
    holding,
    isActive: pinned === holding?.id,
  };
}
