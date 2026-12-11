'use client';

import { useEffect, useState } from 'react';

export function useModel(value: string) {
  const [dividends, setDividends] = useState(value);

  useEffect(() => {
    setDividends(value);
  }, [value]);

  const handleOnChange = (item: string) => {
    setDividends(() => dividends === item ? '' : item);
  };

  return {
    dividends,
    handleOnChange,
    isBlocked: !dividends,
  };
};
