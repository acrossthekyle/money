// @ts-expect-error - no ts
import * as finnhub from 'finnhub';

import type { Quote } from '../../types';

import type { FinnhubQuoteResponse } from './types';

export function quote() {
  const client = new finnhub.DefaultApi(process.env.FINNHUB_API_KEY);

  return {
    get: async (symbol: string): Promise<Quote | undefined> => {
      const result = await new Promise<FinnhubQuoteResponse>(
        (resolve, reject) => {
          client.quote(
            symbol,
            (error: unknown, data: FinnhubQuoteResponse) =>
              error ? reject(error) : resolve(data)
            );
          },
      );

      if (!result || (result.c === 0 && result.h === 0)) {
        throw new Error;
      }

      return {
        current: Number(result.c),
        symbol,
      };
    },
  };
};
