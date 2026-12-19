import { differenceInDays, format, parseISO } from 'date-fns';
import { NextResponse } from 'next/server';

import { DATE_ISO } from '@/constants';
import { db } from '@/db';
import type { Investment } from '@/types';
import { currency, date } from '@/utils';
import { delay } from '@/utils/routes';

import { dividends } from './adapters/alphavantage';
import { quote } from './adapters/finnhub';
import type { Result } from './types';
import {
  calculateAnnualYield,
  calculatePayouts,
  getFuturePayouts,
} from './utils';

export async function POST() {
  if (
    process.env.FINNHUB_ENABLED === 'false' ||
    process.env.ALPVA_VANTAGE_ENABLED === 'false' ||
    !process.env.FINNHUB_API_KEY ||
    !process.env.ALPHA_VANTAGE_API_KEY
  ) {
    return NextResponse.json({ items: [] });
  }

  const { investments } = await db.tables.investments();
  const { zone } = await db.tables.settings();

  let areSomeStale = false;

  investments.forEach((investment: Investment) => {
    const days = investment.updated
      ? differenceInDays(date(zone), parseISO(investment.updated))
      : null;

    areSomeStale = days === null || (days !== null && days >= 1);
  });

  if (!areSomeStale) {
    return NextResponse.json({ items: investments });
  }

  const symbols = [...new Set(investments.map((investment: Investment) => investment.symbol))];

  try {
    const { get: getDividends } = dividends();
    const { get: getQuote } = quote();

    const results: Result[] = [];

    for (let index = 0; index < symbols.length; index++) {
      await delay(1100);

      try {
        const symbol = symbols[index];

        const dividended = await getDividends(symbol);
        const quoted = await getQuote(symbol);

        results.push({
          current: currency(quoted?.current || 0),
          symbol,
          yield: calculateAnnualYield(quoted?.current, dividended?.history),
          payouts: getFuturePayouts(dividended?.history),
        });
      } catch {
        // yolo
      }
    }

    const finalized: Investment[] = [];

    investments.forEach((investment: Investment) => {
      const found = results.find((result: Result) => result.symbol === investment.symbol);

      if (found) {
        finalized.push({
          ...investment,
          current: found.current,
          yield: found.yield,
          payouts: calculatePayouts(found.payouts, investment.quantity, zone),
          updated: format(date(zone), DATE_ISO),
        });
      }
    });

    if (finalized.length > 0) {
      await db.writeAll('investments', finalized);
    }

    return NextResponse.json({ items: finalized });
  } catch {
    return NextResponse.json({}, {
      status: 500,
    });
  }
}
