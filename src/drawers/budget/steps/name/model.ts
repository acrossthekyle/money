'use client';

import { useEffect, useState } from 'react';

export function useModel(value: string) {
  const [name, setName] = useState(value);

  useEffect(() => {
    setName(value);
  }, [value]);

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  return {
    handleOnChange,
    isBlocked: !name,
    name,
  };
};
