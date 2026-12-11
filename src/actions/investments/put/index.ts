'use server';

import { v4 as uuidv4 } from 'uuid';

import { db } from '@/db';
import type {
  Investment,
  InvestmentPutActionInput,
  InvestmentPutActionResponse,
} from '@/types';

import { validator } from './validator';

export async function put(
  state: InvestmentPutActionResponse | null,
  input: InvestmentPutActionInput,
): Promise<InvestmentPutActionResponse> {
  const validated = validator.safeParse({
    name: input.data.name,
    quantity: input.data.quantity,
    symbol: input.data.symbol,
    dividends: input.data.dividends,
  });

  if (!validated.success) {
    return {
      investment: {} as Investment,
      isSuccess: false,
      message: 'One or more fields are incorrect or missing',
    };
  }

  const { investments } = await db.tables.investments();

  const found = investments.find((item: Investment) => item.id === input.id);

  if (!found && input.id !== null) {
    return {
      investment: {} as Investment,
      isSuccess: false,
      message: 'Investment does not exist',
    };
  }

  const result: Investment = {
    ...validated.data,
    ...{
      id: input.id || uuidv4(),
      parent: input.parent,
    },
  };

  await db.write('investments', result);

  return {
    investment: result,
    isSuccess: true,
    message: 'Success',
  };
};
