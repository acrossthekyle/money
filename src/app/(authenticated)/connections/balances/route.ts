import { differenceInDays, format, parseISO } from 'date-fns';
import { NextResponse } from 'next/server';
import type { AccountBase } from 'plaid/legacy';

import { DATE_ISO } from '@/constants';
import { db } from '@/db';
import type { Holding, Syncable } from '@/types';
import { date } from '@/utils';

import { client } from '../client';

import { synchronize } from './utils';

export async function POST(request: Request) {
  try {
    if (process.env.PLAID_ENABLED === 'false') {
      return NextResponse.json({ synced: [], unsynced: [] });
    }

    const { connections } = await db.tables.connections();
    const { holdings } = await db.tables.holdings();
    const { zone } = await db.tables.settings();

    const { connection } = await request.json();

    const found = connections.find((item) => item.id === connection);

    if (!found || !found?.token) {
      return NextResponse.json({ synced: [], unsynced: [] }, {
        status: 401,
      });
    }

    const days = connection.updated
      ? differenceInDays(date(zone), parseISO(connection.updated))
      : 1;

    if (days < 1) {
      const matched = holdings.filter((holding: Holding) => {
        return connection.holdings.includes(holding.id);
      });

      return NextResponse.json({ synced: matched, unsynced: [] });
    }

    const response = await client.accountsGet({
      access_token: found.token,
    });

    const syncable: Syncable[] = response.data.accounts.map((account: AccountBase) => ({
      id: account.account_id,
      name: account.name,
      institution: response.data.item.institution_name || 'N/A',
      official: account.official_name || '',
      mask: account.mask || '',
      type: account.subtype || 'unknown',
      balance: account.balances.current || 0,
    }));

    const { synced, unsynced } = await synchronize(syncable, holdings, zone);

    await db.write('connections', {
      ...found,
      updated: format(date(zone), DATE_ISO),
    });

    return NextResponse.json({
      synced,
      unsynced,
    });
  } catch {
    return NextResponse.json({}, {
      status: 500,
    });
  };
};
