'use server';

import { format } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';

import { DATE_ISO } from '@/constants';
import { db } from '@/db';
import type {
  Holding,
  HoldingPutActionInput,
  HoldingPutActionResponse,
} from '@/types';
import { balancize, date } from '@/utils';

import { interestize } from '../../utils';

import { validator } from './validator';

export async function put(
  state: HoldingPutActionResponse | null,
  input: HoldingPutActionInput,
): Promise<HoldingPutActionResponse> {
  const validated = validator.safeParse({
    balance: input.data.balance,
    interest: input.data.interest,
    kind: input.data.kind,
    limit: input.data.limit,
    name: input.data.name,
    type: input.data.type,
    zillow: input.data.zillow,
  });

  if (!validated.success) {
    return {
      holding: {} as Holding,
      isSuccess: false,
      message: 'One or more fields are incorrect or missing',
    };
  }

  const { holdings } = await db.tables.holdings();
  const { zone } = await db.tables.settings();

  const found = holdings.find((item: Holding) => item.id === input.id);

  if (!found && input.id !== null) {
    return {
      holding: {} as Holding,
      isSuccess: false,
      message: 'Portfolio item does not exist',
    };
  }

  const result: Holding = {
    ...validated.data,
    ...{
      balance: balancize(validated.data.balance),
      limit: validated.data.limit === null ? '' : balancize(validated.data.limit || ''),
      id: input.id || uuidv4(),
      interest: interestize(validated.data.interest === null ? '' : (validated.data.interest || '')),
      plaid: found?.plaid || '',
      updated: format(date(zone), DATE_ISO),
      zillow: validated.data.zillow || '',
    },
  };

  await db.write('holdings', result);

  return {
    holding: result,
    isSuccess: true,
    message: 'Success',
  };
};
