'use server';

import { differenceInDays, parseISO } from 'date-fns';
import { cookies } from 'next/headers';
import * as z from 'zod';

import { db } from '@/db';
import type {
  AuthOtpActionInput,
  AuthOtpActionResponse,
} from '@/types';
import { date } from '@/utils';

import { verify } from './utils';

const Form = z.object({
  otp: z.string(),
});

export async function otp(
  state: AuthOtpActionResponse | null,
  input: AuthOtpActionInput,
): Promise<AuthOtpActionResponse> {
  const validated = Form.safeParse({
    otp: input.otp,
  });

  if (!validated.success) {
    return {
      isSuccess: false,
      isSyncStale: false,
      message: 'One-Time Password is required',
      redirect: '/login/otp',
    };
  }

  const { otp, otp_expires, zone } = await db.tables.settings();

  if (otp === null || otp_expires === null) {
    await db.eraseAll('settings', ['otp', 'otp_expires']);

    return {
      isSuccess: false,
      isSyncStale: false,
      message: 'One-Time Password look-up failed',
      redirect: '/login/otp',
    };
  }

  if (new Date() > new Date(otp_expires)) {
    await db.eraseAll('settings', ['otp', 'otp_expires']);

    return {
      isSuccess: false,
      isSyncStale: false,
      message: 'One-Time Password is expired',
      redirect: '/login/otp',
    };
  }

  const isValid = verify(validated.data.otp, otp);

  if (!isValid) {
    await db.eraseAll('settings', ['otp', 'otp_expires']);

    return {
      isSuccess: false,
      isSyncStale: false,
      message: 'One-Time Password is not valid',
      redirect: '/login/otp',
    };
  }

  const { holding } = await db.queries.getPinned();

  if (holding === null) {
    await db.eraseAll('settings', ['otp', 'otp_expires']);

    return {
      isSuccess: false,
      isSyncStale: false,
      message: 'No portfolio exists',
      redirect: '/login/otp',
    };
  }

  await db.eraseAll('settings', ['otp', 'otp_expires']);

  const cookieStore = await cookies();

  cookieStore.set('app_session', process.env.AUTH_COOKIE_VALUE!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: Number(process.env.AUTH_SESSION_TIME || 60 * 60),
    path: '/',
  });

  const { connections } = await db.tables.connections();

  let areSomeStale = false;

  connections.forEach((connection) => {
    const days = connection.updated
      ? differenceInDays(date(zone), parseISO(connection.updated))
      : null;

    areSomeStale = days === null || (days !== null && days >= 1);
  });

  return {
    isSuccess: true,
    isSyncStale: process.env.PLAID_ENABLED === 'true' ? areSomeStale : false,
    message: '',
    redirect: `/${holding}`,
  };
};
