import type { Dividend } from '../../types';

import type {
  AlphaVantageDividendsResponse,
  AlphaVantageDividendEntry,
} from './types';

export function dividends() {
  return {
    get: async (symbol: string): Promise<{ history?: Dividend[]; }> => {
      const response = await fetch(
        `https://www.alphavantage.co/query?function=DIVIDENDS&symbol=${encodeURIComponent(symbol)}&apikey=${process.env.ALPHA_VANTAGE_API_KEY}`,
        {
          next: {
            revalidate: 86400, // 24 hours
          },
        },
      );

      if (!response.ok) {
        throw new Error;
      }

      const result: AlphaVantageDividendsResponse = await response.json();

      if (result?.Information) {
        throw new Error;
      }

      return {
        history: (result?.data || []).map((entry: AlphaVantageDividendEntry) => {
          return {
            amount: entry.amount,
            date: entry.ex_dividend_date,
          };
        }),
      };
    },
  };
}
