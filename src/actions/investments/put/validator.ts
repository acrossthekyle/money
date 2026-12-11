import * as z from 'zod';

export const validator = z.object({
  name: z.string(),
  quantity: z.string(),
  symbol: z.string(),
  dividends: z.enum([
    'none',
    'weekly',
    'monthly',
    'quarterly',
    'annually',
  ]),
});
