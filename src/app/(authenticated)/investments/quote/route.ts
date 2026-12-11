// @ts-expect-error - no ts
import * as finnhub from 'finnhub';
import { NextResponse } from 'next/server';

import { db } from '@/db';
import type { Investment } from '@/types';
import { currency } from '@/utils';

type FinnhubQuoteResponse = {
  c: number;  // current price
  d: number;  // change
  dp: number; // percent change
  h: number;  // high price
  l: number;  // low price
  o: number;  // open price
  pc: number; // previous price
};

type AlphaVantageDividendEntry = {
  ex_dividend_date: string;
  declaration_date: string;
  record_date: string;
  payment_date: string;
  amount: string;
};

type AlphaVantageDividendsResponse = {
  symbol?: string;
  data?: AlphaVantageDividendEntry[];
  Information?: string;
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function calculateAnnualYield(
  currentPrice: number,
  dividends?: AlphaVantageDividendEntry[],
): number | null {
  if (!dividends || dividends.length === 0 || currentPrice <= 0) {
    return null;
  }

  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

  const ttmTotal = dividends
    .filter((entry) => new Date(entry.ex_dividend_date) >= oneYearAgo)
    .reduce((sum, entry) => sum + parseFloat(entry.amount || '0'), 0);

  if (ttmTotal <= 0) {
    return null;
  }

  return Number(((ttmTotal / currentPrice) * 100).toFixed(2));
};

async function get(
  client: InstanceType<typeof finnhub.DefaultApi>,
  symbol: string,
  investments: Investment[],
): Promise<Investment> {
  const investment = investments.find((item: Investment) => item.symbol === symbol);

  if (!investment) {
    throw new Error;
  }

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
    ...investment,
    current: currency(quote.c),
    yield: calculateAnnualYield(quote.c, dividends?.data),
  };
}

export async function POST(request: Request) {
  const { parent, symbols } = await request.json();

  if (!parent || !symbols || symbols.length === 0 || symbols.length > 15) {
    return NextResponse.json({}, {
      status: 400,
    });
  }

  if (!process.env.FINNHUB_API_KEY || !process.env.ALPHA_VANTAGE_API_KEY) {
    return NextResponse.json({}, {
      status: 401,
    });
  }

  const { investments } = await db.tables.investments();
  const related = investments.filter((item: Investment) => item.parent === parent);

  try {
    const client = new finnhub.DefaultApi(process.env.FINNHUB_API_KEY);

    const items: Investment[] = [];

    for (let index = 0; index < symbols.length; index++) {
      await delay(1100);

      try {
        const item = await get(client, symbols[index], related);

        items.push(item);
      } catch {
        // yolo
      }
    }

    const symboled = investments.filter((investment: Investment) => {
      return symbols.includes(investment.symbol);
    });

    const updateable: Investment[] = [];

    symboled.forEach((investment: Investment) => {
      const found = items.find((item: Investment) => item.symbol === investment.symbol);

      if (found) {
        updateable.push({
          ...investment,
          current: found.current,
          yield: found.yield,
        });
      }
    });

    if (updateable.length > 0) {
      await db.writeAll('investments', updateable);
    }

    return NextResponse.json({ items }, {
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
