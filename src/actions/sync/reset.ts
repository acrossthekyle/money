'use server';

import { db } from '@/db';

export async function reset(): Promise<void> {
  await db.eraseAll('settings', ['plaid', 'synced']);
};
