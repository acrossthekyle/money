'use client';

import { useEffect, useRef, useState } from 'react';

import { useStore, useToasts } from '@/hooks';
import type { Investment } from '@/types';

export function useModel() {
  const [canSync, setCanSync] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { holdings, investments } = useStore();
  const { onToast } = useToasts();

  const items = investments.selectInvestments();

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, []);

  const handleOnClick = async () => {
    setIsSyncing(true);

    const response = await fetch('/investments/quote', {
      method: 'POST',
      body: JSON.stringify({
        parent: holdings.selectId(),
        symbols: items.map((item: Investment) => item.symbol),
      }),
    });

    setIsSyncing(false);

    if (response.ok) {
      const data = await response.json();

      data.items.forEach((item: Investment) => {
        investments.setInvestment(item);
      });
    }

    onToast({
      title: 'Success',
      body: 'Investment data has been refreshed',
    });

    setCanSync(false);

    if (timer.current) {
      clearTimeout(timer.current);
    }

    timer.current = setTimeout(() => {
      setCanSync(true);

      timer.current = null;
    }, 60000);
  };

  return {
    canSync,
    handleOnClick,
    isSyncing,
  };
}
