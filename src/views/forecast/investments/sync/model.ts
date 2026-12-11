'use client';

import { useEffect, useRef, useState } from 'react';

import { useStore, useToasts } from '@/hooks';
import type { Investment } from '@/types';

export function useModel() {
  const [canSync, setCanSync] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { investments } = useStore();
  const { onToast } = useToasts();

  const items = investments.selectInvestments();

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, []);

  const sync = async () => {
    setIsSyncing(true);

    const response = await fetch('/investments/quote', {
      method: 'POST',
      body: JSON.stringify({
        symbols: items.map((item: Investment) => item.symbol),
      }),
    });

    setIsSyncing(false);

    if (response.ok) {
      const data = await response.json();

      console.log('data: ', data);
    }

    onToast({
      title: 'Success',
      body: 'Investment data has been refreshed',
    });

    setIsSyncing(false);

    setCanSync(false);

    if (timer.current) {
      clearTimeout(timer.current);
    }

    timer.current = setTimeout(() => {
      setCanSync(true);

      timer.current = null;
    }, 60000); // 1 minute
  };

  useEffect(() => {
    if (items.length > 0) {
      // sync();
    }
  }, [items.length]);

  const handleOnClick = () => {
    sync();
  };

  return {
    canSync,
    handleOnClick,
    isSyncing,
  };
}
