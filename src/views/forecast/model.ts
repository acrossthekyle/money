'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

import { useBudget, useStore, useSyncStale, useToasts } from '@/hooks';

const activeRefs = new Set<string>();

export function useModel() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const { isActive, onBudget } = useBudget();
  const { budgets, date, forecasts, holdings, investments } = useStore();
  const { onSyncStale } = useSyncStale();
  const { onToast } = useToasts();

  const dateable = date.select();
  const days = forecasts.selectCalendar();
  const months = forecasts.selectYear();

  useEffect(() => {
    const isSyncStale = sessionStorage.getItem('isSyncStale');

    if (isSyncStale === 'true') {
      const timer = setTimeout(() => {
        sessionStorage.removeItem('isSyncStale');

        investments.setIsSyncing(true);
        investments.sync();

        onToast({
          title: 'Updating',
          body: 'Investment holdings syncing',
        });

        onSyncStale();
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
    date: dateable,
    days,
    holding: holdings.selectHolding(),
    investments: investments.selectInvestments(),
    months,
  };
};
