'use client';

import { useState } from 'react';

import { useLink, useStore, useSync } from '@/hooks';
import type { DrawerLinkData, Holding } from '@/types';

export function useModel() {
  const [errorCount, setErrorCount] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [isSynced, setIsSynced] = useState<boolean | null>(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [unsynced, setUnsynced] = useState([]);

  const { onLink } = useLink<DrawerLinkData>();
  const { forecasts, holdings } = useStore();
  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onClose,
    onReset,
  } = useSync();

  const handleOnConfirm = async () => {
    if (errorCount > 1) {
      onClose();

      return;
    }

    if (isSynced === true) {
      onClose();

      return;
    }

    if (isSynced === null) {
      onReset();

      onLink({
        unsynced,
      });

      return;
    }

    setHasError(false);
    setIsSynced(false);
    setIsSyncing(true);

    const response = await fetch('/sync/balances', { method: 'POST' });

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

  return {
    handleOnConfirm,
    hasError,
    hasErroredTooMuch: errorCount > 1,
    instance,
    isActive,
    isBase,
    isDecked,
    isSynced,
    isSyncing,
    onClose,
  };
}
