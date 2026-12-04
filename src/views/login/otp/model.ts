'use client';

import { useRouter } from 'next/navigation';
import { startTransition, useActionState, useEffect, useRef, useState } from 'react';

import { otp } from '@/actions/auth/otp';
import { useToasts } from '@/hooks';

export function useModel() {
  const router = useRouter();

  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const { onToast } = useToasts();

  const code = digits.join('');

  const [response, action, isPending] = useActionState(otp, null);

  useEffect(() => {
    if (response) {
      if (response.isSuccess) {
        sessionStorage.setItem(
          'isSyncStale',
          response.isSyncStale ? 'true' : 'false',
        );
      } else {
        onToast({
          title: 'Error',
          body: response.message,
        });
      }

      router.push(response.redirect);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps, @eslint-react/exhaustive-deps
  }, [response]);

  const autoFill = (value: string, startAt: number = 0) => {
    const cleaned = value.replace(/\D/g, '');

    if (!cleaned) {
      return;
    }

    const offset = cleaned.length >= 6 ? 0 : startAt;

    const parts = cleaned.slice(0, 6 - offset).split('');

    setDigits((previous) => {
      const updated = [...previous];

      parts.forEach((character, index) => {
        updated[offset + index] = character;
      });

      return updated;
    });

    const next = Math.min(offset + parts.length, 5);

    refs.current[next]?.focus();

    return cleaned;
  };

  const handleOnChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const raw = event.target.value.trim();

    if (raw.length > 1) {
      autoFill(raw, index);

      return;
    }

    const digit = raw.replace(/\D/g, '');

    setDigits((previous) => {
      const next = [...previous];
      next[index] = digit;

      return next;
    });

    if (digit && index < 5) {
      refs.current[index + 1]?.focus();
    }
  };

  const handleOnKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  const handleOnPaste = (
    event: React.ClipboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    event.preventDefault();

    const pasted = autoFill(event.clipboardData.getData('text'), index);

    setTimeout(() => {
      handleOnSubmit(pasted);
    }, 300);
  };

  const handleOnSubmit = (pasted?: string) => {
    startTransition(async () => {
      await action({
        otp: pasted || code,
      });
    });
  };

  return {
    digits,
    handleOnChange,
    handleOnKeyDown,
    handleOnPaste,
    handleOnSubmit,
    isBlocked: code.length !== 6,
    isPending,
    refs,
  };
};
