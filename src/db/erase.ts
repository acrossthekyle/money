import type { Record } from '@/types';

import { storage } from './storage';

export async function erase(table: string, id: string) {
  const system = await storage();

  const existing = await system.read(table) as Record[];

  if (existing.length) {
    const updated = existing.filter((item: Record) => item.id !== id);

    await system.write(table, updated);
  }
};

export async function eraseAll(table: string, data: string[]) {
  const system = await storage();

  const existing = await system.read(table) as Record[];

  if (existing.length) {
    const removeable = new Set(data);

    const updated = existing.filter((item: Record) => !removeable.has(item.id));

    await system.write(table, updated);
  }
};
