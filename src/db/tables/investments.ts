import type { Investment } from '@/types';

import { read } from '../read';

type Return = {
  investments: Investment[];
};

export async function investments(): Promise<Return> {
  const result = await read('investments') as Investment[];

  return {
    investments: result,
  };
}
