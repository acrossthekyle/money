import * as z from 'zod';

export const validator = z.object({
  balance: z.string(),
  interest: z.string().nullable().optional(),
  kind: z.enum([
    'financial',
    'investment',
    'property',
  ]),
  limit: z.string().nullable().optional(),
  name: z.string(),
  type: z.enum([
    'credit_card',
    'checking',
    'savings',
    'brokerage',
    'roth',
    'traditional',
    '401k',
    'hsa',
    'residence',
    'vehicle',
    'rental',
    'land',
  ]),
  zillow: z.string().nullable().optional(),
});
