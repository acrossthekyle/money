import type { Connection } from '@/types';

import { read } from '../read';

type Return = {
  connections: Connection[];
};

export async function connections(): Promise<Return> {
  const result = await read('connections') as Connection[];

  return {
    connections: result,
  };
};
