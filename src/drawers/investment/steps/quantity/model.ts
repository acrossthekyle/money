'use client';

import { useEffect, useState } from 'react';

export function useModel(value: string) {
  const [quantity, setQuantity] = useState(value);

  useEffect(() => {
    setQuantity(value);
  }, [value]);

  const handleOnChange = (value: string) => {
    setQuantity(value.replace(/,/g, ''));
  };

  return {
    handleOnChange,
    isBlocked: !quantity,
    quantity,
  };
};
