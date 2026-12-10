'use server';

import { db } from '@/db';
import type {
  ConnectionEraseActionInput,
  ConnectionEraseActionResponse,
} from '@/types';

export async function erase(
  state: ConnectionEraseActionResponse | null,
  input: ConnectionEraseActionInput,
): Promise<ConnectionEraseActionResponse> {
  await db.erase('connections', input.id);

  return {
    isSuccess: true,
  };
};
