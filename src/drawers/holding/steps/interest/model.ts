'use client';

import { useEffect, useState } from 'react';

export function useModel(value: string) {
  const [interest, setInterest] = useState(value);

  useEffect(() => {
    setInterest(value);
  }, [value]);

  const handleOnChange = (value: string) => {
    setInterest(value);
  };

  return {
    handleOnChange,
    interest,
    isBlocked: interest.includes('-') ? !interest.replace('-', '').trim() : !interest,
  };
};
