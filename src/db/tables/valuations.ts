import type { Valuation } from '@/types';

import { read } from '../read';

type Return = {
  valuations: Valuation[];
};

export async function valuations(): Promise<Return> {
  const result = await read('valuations') as Valuation[];

  return {
    valuations: result,
  };
};
