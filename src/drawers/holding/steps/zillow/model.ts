'use client';

import { useEffect, useState } from 'react';

export function useModel(value: string) {
  const [zillow, setZillow] = useState(value);

  useEffect(() => {
    setZillow(value);
  }, [value]);

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setZillow(event.target.value.toLowerCase());
  };

  return {
    handleOnChange,
    zillow,
  };
};
