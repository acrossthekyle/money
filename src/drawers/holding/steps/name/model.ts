'use client';

import { useEffect, useState } from 'react';

export function useModel(value: string, type: string) {
  const [name, setName] = useState(value);

  const isOptional = ['brokerage', 'roth', 'traditional', '401k', 'hsa'].includes(type);

  useEffect(() => {
    setName(value);
  }, [value]);

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  return {
    handleOnChange,
    isBlocked: isOptional ? false : !name,
    isOptional,
    name,
  };
};
