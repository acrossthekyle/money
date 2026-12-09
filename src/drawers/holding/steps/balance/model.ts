'use client';

import { useEffect, useState } from 'react';

export function useModel(value: string) {
  const [balance, setBalance] = useState(value);

  useEffect(() => {
    setBalance(value);
  }, [value]);

  const handleOnChange = (value: string) => {
    setBalance(value.replace(/,/g, ''));
  };

  return {
    balance,
    handleOnChange,
    isBlocked: balance.includes('-') ? !balance.replace('-', '').trim() : !balance,
  };
};
