'use client';

import { useEffect } from 'react';

import { useStore, useSync } from '@/hooks';

export function useModel() {
  const { date, forecasts, holdings } = useStore();
  const { onSync } = useSync();

  const dateable = date.select();
  const days = forecasts.selectCalendar();
  const months = forecasts.selectYear();

  useEffect(() => {
    const isSyncStale = sessionStorage.getItem('isSyncStale');

    if (isSyncStale) {
      const timer = setTimeout(() => {
        sessionStorage.removeItem('isSyncStale');

        onSync();
      }, 1000);

      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps, @eslint-react/exhaustive-deps
  }, []);

  return {
    date: dateable,
    days,
    holding: holdings.selectHolding(),
    months,
  };
};
