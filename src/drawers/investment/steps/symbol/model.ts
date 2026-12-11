'use client';

import { useEffect, useState } from 'react';

export function useModel(value: string) {
  const [symbol, setSymbol] = useState(value);

  useEffect(() => {
    setSymbol(value);
  }, [value]);

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSymbol(event.target.value);
  };

  return {
    handleOnChange,
    isBlocked: !symbol,
    symbol,
  };
};
