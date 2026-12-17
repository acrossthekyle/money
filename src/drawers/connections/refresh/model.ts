'use client';

import { useEffect, useState } from 'react';

import { useConnectionsLink, useStore, useConnectionsRefresh } from '@/hooks';
import type { DrawerLinkData, Holding } from '@/types';

export function useModel() {
  const [errorCount, setErrorCount] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [isSynced, setIsSynced] = useState<boolean | null>(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [unsynced, setUnsynced] = useState([]);

  const { onConnectionsLink } = useConnectionsLink<DrawerLinkData>();
  const { forecasts, holdings, connections } = useStore();
  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onClose,
  } = useConnectionsRefresh();

  const handleOnConfirm = async () => {
    if (errorCount > 1) {
      onClose();

      return;
    }

    if (isSynced === true) {
      onClose();

      setTimeout(() => {
        setErrorCount(0);
        setHasError(false);
        setIsSynced(false);
        setIsSyncing(false);
        setUnsynced([]);
      }, 450);

      return;
    }

    if (isSynced === null) {
      onConnectionsLink({
        unsynced,
      });

      setTimeout(() => {
        setIsSynced(true);
        setUnsynced([]);
      }, 450);

      return;
    }

    setHasError(false);
    setIsSynced(false);
    setIsSyncing(true);

    const response = await fetch('/connections/balances', {
      method: 'POST',
      body: JSON.stringify({ connection: connections.selectId() }),
    });

    if (!response.ok) {
      setErrorCount(previous => previous + 1);
      setHasError(true);
      setIsSyncing(false);

      return;
    }

    const result = await response.json();

    setErrorCount(0);
    setIsSyncing(false);

    if (result.synced.length > 0) {
      result.synced.forEach((updated: Holding) => {
        holdings.setHolding(updated);
      });

      forecasts.setForecast();
    }

    if (result.unsynced.length > 0) {
      setUnsynced(result.unsynced);
      setIsSynced(null);
    } else {
      setUnsynced([]);
      setIsSynced(true);
    }
  };

  const hasErroredTooMuch = errorCount > 1;

  useEffect(() => {
    if (isActive && isSynced === false && !isSyncing && !hasError && !hasErroredTooMuch) {
      handleOnConfirm();
    }
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, [hasError, hasErroredTooMuch, isActive, isSynced, isSyncing]);

  return {
    handleOnConfirm,
    hasError,
    hasErroredTooMuch,
    instance,
    isActive,
    isBase,
    isDecked,
    isSynced,
    isSyncing,
  };
}
