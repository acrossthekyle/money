'use server';

import { Resend } from 'resend';
import * as z from 'zod';

import { db } from '@/db';
import type {
  AuthLoginActionInput,
  AuthLoginActionResponse,
} from '@/types';

import { generate, hash } from './utils';

const resend = new Resend(process.env.RESEND_KEY);

const Form = z.object({
  username: z.string(),
  password: z.string(),
  zone: z.string(),
});

export async function login(
  state: AuthLoginActionResponse | null,
  input: AuthLoginActionInput,
): Promise<AuthLoginActionResponse> {
  const validated = Form.safeParse({
    username: input.username,
    password: input.password,
    zone: input.zone,
  });

  if (!validated.success) {
    return {
      isSuccess: false,
      message: 'Username and/or password is required',
    };
  }

  if (
    validated.data.username.toLowerCase() !== process.env.APP_USERNAME ||
    validated.data.password !== process.env.APP_PASSWORD
  ) {
    return {
      isSuccess: false,
      message: 'Username or password is invalid',
    };
  }

  const otp = generate();

  await db.writeAll('settings', [
    {
      id: 'otp',
      value: hash(otp),
    },
    {
      id: 'otp_expires',
      value: new Date(Date.now() + 10 * 60 * 1000).toString(),
    },
  ]);

  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM!,
    to: [process.env.MFA_USERNAME!],
    subject: 'Basalt OTP Code',
    text: `The verification code is ${otp}. It expires in 10 minutes.`,
  });

  if (error) {
    return {
      isSuccess: false,
      message: 'Unable to email One-Time Password',
    };
  }

  return {
    isSuccess: true,
    message: '',
  };
};
