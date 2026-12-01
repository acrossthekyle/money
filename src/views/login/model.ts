'use client';

import { useRouter } from 'next/navigation';
import { startTransition, useActionState, useEffect, useState } from 'react';

import { login } from '@/actions/auth/login';
import { usePrivacy } from '@/hooks';

export function useModel() {
  const router = useRouter();

  const { onPrivacy } = usePrivacy();

  const [data, setData] = useState({
    password: '',
    username: '',
    zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });

  const [response, action, isPending] = useActionState(login, null);

  useEffect(() => {
    if (response) {
      if (response.isSuccess) {
        router.push('/login/otp');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [response]);

  const handleOnUsername = (event: React.ChangeEvent<HTMLInputElement>) => {
    setData({
      ...data,
      username: event.target.value,
    });
  };

  const handleOnPassword = (event: React.ChangeEvent<HTMLInputElement>) => {
    setData({
      ...data,
      password: event.target.value,
    });
  };

  const handleOnPrivacy = () => {
    onPrivacy();
  };

  const handleOnSubmit = () => {
    startTransition(async () => {
      await action(data);
    });
  };

  return {
    data,
    handleOnPassword,
    handleOnPrivacy,
    handleOnUsername,
    handleOnSubmit,
    isBlocked: (!data.username && !data.password),
    isPending,
  };
};
