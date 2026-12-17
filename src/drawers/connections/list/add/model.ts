'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePlaidLink } from 'react-plaid-link';

import { useStore, useConnectionsList, useConnectionsManage, useToasts } from '@/hooks';

export function useModel() {
  const [canConnect, setCanConnect] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  const { connections } = useStore();
  const { onReset } = useConnectionsList();
  const { onConnectionsManage } = useConnectionsManage();
  const { onToast } = useToasts();

  const handleOnGenerate = useCallback(async (token: string | null) => {
    const response = await fetch('/connections/exchange', {
      method: 'POST',
      body: JSON.stringify({ token }),
    });

    if (!response.ok) {
      return;
    }

    const data = await response.json();

    connections.setConnection(data);
    connections.setId(data.id);

    onToast({
      title: 'Success',
      body: `Connection established with ${data.name}`,
    });

    setTimeout(() => {
      onConnectionsManage();
    }, 300);
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, [onToast, connections]);

  const { open, ready } = usePlaidLink({
    token,
    onExit: () => {
      setToken(null);
    },
    onSuccess: handleOnGenerate,
  });

  useEffect(() => {
    if (canConnect && ready) {
      setCanConnect(false);

      onReset();

      open();
    }
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, [canConnect, ready, open]);

  const handleOnPrepareToConnect = async () => {
    const response = await fetch('/connections/tokenize', { method: 'POST' });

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
