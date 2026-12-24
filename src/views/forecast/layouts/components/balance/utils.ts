import type { Holding } from '@/types'
import { currency } from '@/utils';

export function balance(holding: Holding, worth: number) {
  if (holding.type === 'credit_card') {
    const limit = Number(holding.limit || 0);
    const amount = Number(holding.balance) > 0 ? Number(limit) : Number(limit) + Number(holding.balance);
    const percent = limit === 0 ? 100 : (amount / limit) * 100;

    return {
      amount: limit === 0 ? 'Set account limit for available balance' : `$${currency(amount, true)} Available`,
      percent,
      total: limit === 0 ? '' : `$${currency(limit, true)} Limit`,
    };
  }

  const percent = (Number(holding.balance) / worth) * 100;

  return {
    amount: `$${currency(percent, true)}% of Net Worth`,
    percent,
    total: `$${currency(worth, true)}`,
  };
};
