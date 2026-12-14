import * as z from 'zod';

export const validator = z.object({
  name: z.string(),
  quantity: z.string(),
  symbol: z.string(),
});
