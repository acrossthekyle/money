'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePlaidLink } from 'react-plaid-link';

import { useOptions, useStore, useToasts } from '@/hooks';

export function useModel() {
  const [canConnect, setCanConnect] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  const { onClose } = useOptions();
  const { sync } = useStore();
  const { onToast } = useToasts();

  const handleOnGenerate = useCallback(async (token: string | null) => {
    const response = await fetch('/sync/exchange', {
      method: 'POST',
      body: JSON.stringify({ token }),
    });

    if (!response.ok) {
      return;
    }

    sync.setCanSync(true);

    onToast({
      title: 'Success',
      body: 'Financial connection(s) established',
    });
  }, [onToast, sync]);

  const { open, ready } = usePlaidLink({
    token,
    onExit: () => {
      setToken(null);
    },
    onSuccess: handleOnGenerate,
  });

  useEffect(() => {
    if (canConnect && ready) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCanConnect(false);

      onClose();

      open();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canConnect, ready, open]);

  const handleOnPrepareToConnect = async () => {
    const response = await fetch('/sync/tokenize', { method: 'POST' });

    if (!response.ok) {
      return;
    }

    const data = await response.json();

    setToken(data.token);
  };

  const handleOnClick = async () => {
    setCanConnect(true);

    await handleOnPrepareToConnect();
  };

  return {
    handleOnClick,
  };
}
