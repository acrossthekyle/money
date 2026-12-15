import type { Generic } from '@/types';

import { read } from '../read';

type Return = {
  otp: string | null;
  otp_expires: string | null;
  pinned: string;
  zone: string;
};

export async function settings(): Promise<Return> {
  const records = await read('settings') as Generic[];

  const otp = records.find((item: Generic) => item.id === 'otp')?.value || null;
  const otp_expires = records.find((item: Generic) => item.id === 'otp_expires')?.value || null;
  const pinned = records.find((item: Generic) => item.id === 'pinned')?.value || '';
  const zone = records.find((item: Generic) => item.id === 'timezone')?.value || 'UTC';

  return {
    otp,
    otp_expires,
    pinned,
    zone,
  };
}
