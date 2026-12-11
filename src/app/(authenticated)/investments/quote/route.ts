// @ts-expect-error - The official finnhub package lacks bundled TypeScript definitions
import * as finnhub from 'finnhub';
import { NextResponse } from 'next/server';

type FinnhubQuoteResponse = {
  c: number;  // Current price
  d: number;  // Change
  dp: number; // Percent change
  h: number;  // High price of the day
  l: number;  // Low price of the day
  o: number;  // Open price of the day
  pc: number; // Previous close price
};

type FinnhubBasicFinancialsResponse = {
  symbol: string;
  metricType: string;
  metric: {
    dividendYieldIndicatedAnnual?: number | null;
    dividendPerShareAnnual?: number | null;
    [key: string]: unknown;
  };
};

type TickerQuote = {
  current: number;
  dividend: number | null;
  symbol: string;
};

async function get(
  client: InstanceType<typeof finnhub.DefaultApi>,
  symbol: string,
): Promise<TickerQuote> {
  const [quote, financials] = await Promise.all([
    new Promise<FinnhubQuoteResponse>((resolve, reject) => {
      client.quote(
        symbol,
        (error: unknown, data: FinnhubQuoteResponse) =>
          error ? reject(error) : resolve(data)
        );
      },
    ),
    new Promise<FinnhubBasicFinancialsResponse>((resolve, reject) => {
      client.companyBasicFinancials(
        symbol,
        'all',
        (error: unknown, data: FinnhubBasicFinancialsResponse) =>
          error ? reject(error) : resolve(data)
      );
    }),
  ]);

  if (!quote || (quote.c === 0 && quote.h === 0)) {
    throw new Error;
  }

  return {
    current: quote.c,
    dividend: financials?.metric?.dividendYieldIndicatedAnnual ?? null,
    symbol,
  };
}

export async function POST(request: Request) {
  const { symbols } = await request.json();

  if (!symbols) {
    return NextResponse.json({}, {
      status: 400,
    });
  }

  if (symbols.length === 0) {
    return NextResponse.json({}, {
      status: 400,
    });
  }

  if (symbols.length > 10) {
    return NextResponse.json({}, {
      status: 400,
    });
  }

  if (!process.env.FINNHUB_API_KEY) {
    return NextResponse.json({}, {
      status: 401,
    });
  }

  try {
    const client = new finnhub.DefaultApi(process.env.FINNHUB_API_KEY);

    const settled = await Promise.allSettled(
      symbols.map((symbol: string) => get(client, symbol)),
    );

    const items: TickerQuote[] = [];

    settled.forEach((result) => {
      if (result.status === 'fulfilled') {
        items.push(result.value);
      }
    });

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
