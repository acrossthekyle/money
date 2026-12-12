// @ts-expect-error - no ts
import * as finnhub from 'finnhub';
import { NextResponse } from 'next/server';

import { db } from '@/db';
import type { Investment } from '@/types';
import { currency } from '@/utils';

import type {
  AlphaVantageDividendsResponse,
  FinnhubQuoteResponse,
  GetResult,
} from './types';
import {
  calculateAnnualYield,
  calculatePayouts,
  getFuturePayouts,
} from './utils';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function get(
  client: InstanceType<typeof finnhub.DefaultApi>,
  symbol: string,
): Promise<GetResult> {
  const [quote, dividends] = await Promise.all([
    new Promise<FinnhubQuoteResponse>((resolve, reject) => {
      client.quote(
        symbol,
        (error: unknown, data: FinnhubQuoteResponse) =>
          error ? reject(error) : resolve(data)
        );
      },
    ),
    fetch(
      `https://www.alphavantage.co/query?function=DIVIDENDS&symbol=${encodeURIComponent(symbol)}&apikey=${process.env.ALPHA_VANTAGE_API_KEY}`,
      {
        next: {
          revalidate: 86400, // 24 hours
        },
      },
    ).then((response) => response.json() as Promise<AlphaVantageDividendsResponse>),
  ]);

  if (!quote || (quote.c === 0 && quote.h === 0)) {
    throw new Error;
  }

  if (dividends?.Information) {
    throw new Error;
  }

  return {
    current: currency(quote.c),
    symbol,
    yield: calculateAnnualYield(quote.c, dividends?.data),
    payouts: getFuturePayouts(dividends?.data),
  };
}

export async function POST() {
  if (process.env.FINNHUB_ENABLED === 'false' || process.env.ALPVA_VANTAGE_ENABLED === 'false') {
    return NextResponse.json({}, {
      status: 401,
    });
  }

  if (!process.env.FINNHUB_API_KEY || !process.env.ALPHA_VANTAGE_API_KEY) {
    return NextResponse.json({}, {
      status: 401,
    });
  }

  const { investments } = await db.tables.investments();
  const { zone } = await db.tables.settings();

  const symbols = [...new Set(investments.map((investment: Investment) => investment.symbol))];

  try {
    const client = new finnhub.DefaultApi(process.env.FINNHUB_API_KEY);

    const results: GetResult[] = [];

    for (let index = 0; index < symbols.length; index++) {
      await delay(1100);

      try {
        const item = await get(client, symbols[index]);

        results.push(item);
      } catch {
        // yolo
      }
    }

    const finalized: Investment[] = [];

    investments.forEach((investment: Investment) => {
      const found = results.find((result: GetResult) => result.symbol === investment.symbol);

      if (found) {
        finalized.push({
          ...investment,
          current: found.current,
          yield: found.yield,
          payouts: calculatePayouts(found.payouts, investment.quantity, zone),
        });
      }
    });

    if (finalized.length > 0) {
      await db.writeAll('investments', finalized);
    }

    return NextResponse.json({ items: finalized }, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
      },
    });
  } catch {
    return NextResponse.json({}, {
      status: 500,
    });
  }
}
