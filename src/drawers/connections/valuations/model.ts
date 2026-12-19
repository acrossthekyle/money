'use client';

import { useEffect, useState } from 'react';

import { useConnectionsValuations, useStore } from '@/hooks';
import type { Holding, Valuation } from '@/types';

export function useModel() {
  const [errorCount, setErrorCount] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [isSynced, setIsSynced] = useState<boolean | null>(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const { forecasts, holdings, valuations } = useStore();
  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onClose,
  } = useConnectionsValuations();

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

    const response = await fetch('/valuations/sync', {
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

    if (result.items.length > 0) {
      valuations.set(result.items);

      const parents = holdings.selectHoldings();

      result.items.forEach((valuation: Valuation) => {
        const found = parents.find((parent: Holding) => valuation.parent === parent.id);

        if (found) {
          holdings.setHolding({
            ...found,
            balance: valuation.current,
          });
        }
      });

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
