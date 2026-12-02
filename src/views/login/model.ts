'use client';

import { useRouter } from 'next/navigation';
import { startTransition, useActionState, useEffect, useState } from 'react';

import { login } from '@/actions/auth/login';
import { usePrivacy, useToasts } from '@/hooks';

export function useModel() {
  const router = useRouter();

  const { onPrivacy } = usePrivacy();
  const { onToast } = useToasts();

  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

  const [response, action, isPending] = useActionState(login, null);

  useEffect(() => {
    if (response) {
      if (response.isSuccess) {
        router.push('/login/otp');
      } else {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPassword('');

        onToast({
          title: 'Error',
          body: response.message,
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [response]);

  const handleOnUsername = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(event.target.value.trim());
  };

  const handleOnPassword = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value.trim());
  };

  const handleOnPrivacy = () => {
    onPrivacy();
  };

  const handleOnSubmit = () => {
    startTransition(async () => {
      await action({
        username,
        password,
        zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      });
    });
  };

  return {
    handleOnPassword,
    handleOnPrivacy,
    handleOnUsername,
    handleOnSubmit,
    isBlocked: (!username && !password),
    isPending,
    password,
    username,
  };
};
