'use server';

import { format } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';

import { DATE_ISO } from '@/constants';
import { db } from '@/db';
import type {
  Investment,
  InvestmentPutActionInput,
  InvestmentPutActionResponse,
} from '@/types';
import { date } from '@/utils';

import { validator } from './validator';

export async function put(
  state: InvestmentPutActionResponse | null,
  input: InvestmentPutActionInput,
): Promise<InvestmentPutActionResponse> {
  const validated = validator.safeParse({
    name: input.data.name,
    quantity: input.data.quantity,
    symbol: input.data.symbol,
  });

  if (!validated.success) {
    return {
      investment: {} as Investment,
      isSuccess: false,
      message: 'One or more fields are incorrect or missing',
    };
  }

  const { investments } = await db.tables.investments();
  const { zone } = await db.tables.settings();

  const found = investments.find((item: Investment) => item.id === input.id);

  if (!found && input.id !== null) {
    return {
      investment: {} as Investment,
      isSuccess: false,
      message: 'Investment does not exist',
    };
  }

  if (input.id === null) {
    const exists = investments.filter((item: Investment) => item.parent === input.parent && item.symbol === validated.data.symbol).length > 0;

    if (exists) {
      return {
        investment: {} as Investment,
        isSuccess: false,
        message: 'Investment already exists',
      };
    }
  }

  const result: Investment = {
    ...validated.data,
    ...{
      current: found?.current || '',
      yield: found?.yield || null,
      id: input.id || uuidv4(),
      parent: input.parent,
      payouts: found?.payouts || [],
      updated: format(date(zone), DATE_ISO),
    },
  };

  await db.write('investments', result);

  return {
    investment: result,
    isSuccess: true,
    message: 'Success',
  };
};
