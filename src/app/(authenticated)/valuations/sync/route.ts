import { differenceInDays, format, parseISO } from 'date-fns';
import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

import { DATE_ISO } from '@/constants';
import { db } from '@/db';
import type { Holding, Valuation } from '@/types';
import { date } from '@/utils';
import { delay } from '@/utils/routes';

import { get } from './adapters/zillow';

export async function POST() {
  if (process.env.REALTY_API_IO_ENABLED === 'false' || !process.env.REALTY_API_IO_API_KEY) {
    return NextResponse.json({ items: [] });
  }

  const { holdings } = await db.tables.holdings();
  const { valuations } = await db.tables.valuations();
  const { zone } = await db.tables.settings();

  let areSomeStale = false;

  valuations.forEach((valuation: Valuation) => {
    const days = valuation.updated
      ? differenceInDays(date(zone), parseISO(valuation.updated))
      : null;

    areSomeStale = days === null || (days !== null && days >= 1);
  });

  if (!areSomeStale) {
    return NextResponse.json({ items: valuations });
  }

  const fetchables = holdings.filter((holding: Holding) => !!(holding.zillow || ''));

  const results: Valuation[] = [];

  try {
    for (let index = 0; index < fetchables.length; index++) {
      await delay(1000);

      try {
        const holding = fetchables[index];

        const found = valuations.find((valuation: Valuation) => valuation.parent === holding.id);

        const result = await get(holding.zillow || '');

        await db.write('holdings', {
          ...holding,
          balance: result[0].amount,
        });

        results.push({
          id: found?.id || uuidv4(),
          parent: holding.id,
          current: result[0].amount,
          history: result,
          updated: format(date(zone), DATE_ISO),
        });
      } catch {
        // yolo
      }
    }

    if (results.length > 0) {
      await db.writeAll('valuations', results);
    }

    return NextResponse.json({ items: results });
  } catch {
    return NextResponse.json({}, {
      status: 500,
    });
  }
}
