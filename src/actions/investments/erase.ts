'use server';

import { db } from '@/db';
import type {
  InvestmentEraseActionInput,
  InvestmentEraseActionResponse,
} from '@/types';

export async function erase(
  state: InvestmentEraseActionResponse | null,
  input: InvestmentEraseActionInput,
): Promise<InvestmentEraseActionResponse> {
  if (!!input.id) {
    await db.erase('investments', input.id);

    return {
      isSuccess: true,
    };
  }

  return {
    isSuccess: false,
  };
};
