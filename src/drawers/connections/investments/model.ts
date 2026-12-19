'use client';

import { useEffect, useState } from 'react';

import { useConnectionsInvestments, useStore } from '@/hooks';

export function useModel() {
  const [errorCount, setErrorCount] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [isSynced, setIsSynced] = useState<boolean | null>(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const { forecasts, investments } = useStore();
  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onClose,
  } = useConnectionsInvestments();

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
      }, 450);

      return;
    }

    setHasError(false);
    setIsSynced(false);
    setIsSyncing(true);

    const response = await fetch('/investments/sync', {
      method: 'POST',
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
    setIsSynced(true);

    if (result.length > 0) {
      investments.set(result);

      forecasts.setForecast();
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
