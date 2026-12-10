import * as z from 'zod';

export const validator = z.object({
  holdings: z.string().array(),
  institution: z.string(),
  name: z.string(),
  token: z.string(),
  type: z.string(),
});
