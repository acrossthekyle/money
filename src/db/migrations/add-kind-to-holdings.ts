import type { Holding } from '@/types';

import { tables } from '../tables';
import { writeAll } from '../write';

function getKind(type: string) {
  if (type === 'credit_card' || type === 'savings' || type === 'checking') {
    return 'financial';
  }

  if (type === 'residence') {
    return 'property';
  }

  if (type === '401k' || type === 'brokerage' || type === 'traditional' || type === 'hsa') {
    return 'investment';
  }

  return '';
};

function getType(name: string, type: string) {
  if (type === 'credit_card' || type === 'savings' || type === 'checking') {
    return type;
  }

  if (type === 'property') {
    if (name.toLowerCase() === 'house') {
      return 'residence';
    }
  }

  if (type === 'retirement') {
    if (name.toLowerCase() === '401k') {
      return '401k';
    }

    if (name.toLowerCase() === 'brokerage') {
      return 'brokerage';
    }

    if (name.toLowerCase() === 'traditional ira') {
      return 'traditional';
    }

    if (name.toLowerCase() === 'hsa') {
      return 'hsa';
    }
  }

  return '';
};

export async function run(): Promise<void> {
  const { holdings } = await tables.holdings();

  const updated: Holding[] = [];

  holdings.forEach((holding: Holding) => {
    if (holding.kind === undefined || holding.kind === '') {
      const type = getType(holding.name, holding.type);
      const kind = getKind(type);

      updated.push({
        ...holding,
        balance: kind !== 'investment' ? holding.balance : '',
        interest: kind !== 'investment' ? holding.interest : '',
        kind,
        type,
      });
    }
  });

  await writeAll('holdings', updated);
};
