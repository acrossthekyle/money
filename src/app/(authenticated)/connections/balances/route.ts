import { format } from 'date-fns';
import { NextResponse } from 'next/server';
import type { AccountBase } from 'plaid/legacy';

import { DATE_ISO } from '@/constants';
import { db } from '@/db';
import type { Syncable } from '@/types';
import { date } from '@/utils';

import { client } from '../client';

import { synchronize } from './utils';

export async function POST(request: Request) {
  try {
    if (process.env.PLAID_ENABLED === 'false') {
      return NextResponse.json({}, {
        status: 401,
      });
    }

    const { connections } = await db.tables.connections();
    const { holdings } = await db.tables.holdings();
    const { zone } = await db.tables.settings();

    const { connection } = await request.json();

    const found = connections.find((item) => item.id === connection);

    if (!found || !found?.token) {
      return NextResponse.json({}, {
        status: 401,
      });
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
