'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

import { useBudget, useConnectionsStale, useStore } from '@/hooks';

const activeRefs = new Set<string>();

export function useModel() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    isActive,
    onBudget,
  } = useBudget();

  const {
    onConnectionsStale,
  } = useConnectionsStale();

  const {
    budgets,
    date,
    forecasts,
    holdings,
    investments,
    valuations,
  } = useStore();

  useEffect(() => {
    const isSyncStale = sessionStorage.getItem('isSyncStale');

    if (isSyncStale === 'true') {
      const timer = setTimeout(() => {
        sessionStorage.removeItem('isSyncStale');

        onConnectionsStale();
      }, 1000);

      return () => clearTimeout(timer);
    } else {
      const reference = searchParams.get('ref');

      if (!isActive && reference && !activeRefs.has(reference)) {
        activeRefs.add(reference);

        // eslint-disable-next-line  @eslint-react/web-api-no-leaked-timeout
        setTimeout(() => {
          activeRefs.delete(reference);

          budgets.setId(reference);

          onBudget();
        }, 500);

        router.replace(pathname, { scroll: false });
      }
    }
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, []);

  return {
    date: date.select(),
    days: forecasts.selectCalendar(),
    holding: holdings.selectHolding(),
    investments: investments.selectInvestments(),
    months: forecasts.selectYear(),
    valuation: valuations.selectValuation(),
    zone: date.selectZone(),
  };
};
