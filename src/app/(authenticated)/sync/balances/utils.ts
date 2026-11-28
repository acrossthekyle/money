import { format } from 'date-fns';

import { DATE_ISO } from '@/constants';
import type { Holding, Syncable } from '@/types';
import { db } from '@/db';
import { balancize, date } from '@/utils';

type Return = {
  synced: Holding[];
  unsynced: Syncable[];
};

export async function synchronize(
  syncable: Syncable[],
  holdings: Holding[],
  zone: string,
): Promise<Return> {
  const synced: Holding[] = [];
  const unsynced: Syncable[] = [];

  syncable
    .forEach((item: Syncable) => {
      const found = holdings.find(holding => (holding.plaid || '') === item.id);

      if (found) {
        synced.push({
          ...found,
          balance: balancize(
            String(
              found.type === 'credit_card' ? -item.balance : item.balance
            ),
          ),
          updated: format(date(zone), DATE_ISO),
        });
      } else {
        unsynced.push(item);
      }
    });

  if (synced.length > 0) {
    await db.writeAll('holdings', synced);
  }

  return {
    synced,
    unsynced,
  };
};
