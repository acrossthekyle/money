'use server';

import { format } from 'date-fns';

import { DATE_ISO } from '@/constants';
import { db } from '@/db';
import type {
  Connection,
  ConnectionPutActionInput,
  ConnectionPutActionResponse,
} from '@/types';
import { date } from '@/utils';

import { validator } from './validator';

export async function put(
  state: ConnectionPutActionResponse | null,
  input: ConnectionPutActionInput,
): Promise<ConnectionPutActionResponse> {
  const validated = validator.safeParse({
    holdings: input.data.holdings,
    institution: input.data.institution,
    name: input.data.name,
    token: input.data.token,
    type: input.data.type,
  });

  if (!validated.success || input.id === null) {
    return {
      connection: {} as Connection,
      isSuccess: false,
      message: 'One or more fields are incorrect or missing',
    };
  }

  const { zone } = await db.tables.settings();

  const result: Connection = {
    ...validated.data,
    ...{
      id: input.id,
      updated: format(date(zone), DATE_ISO),
    },
  };

  await db.write('connections', result);

  return {
    connection: result,
    isSuccess: true,
    message: 'Success',
  };
};
