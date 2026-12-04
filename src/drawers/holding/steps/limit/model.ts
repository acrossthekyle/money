'use client';

import { useEffect, useState } from 'react';

export function useModel(value: string) {
  const [limit, setLimit] = useState(value);

  useEffect(() => {
    setLimit(value);
  }, [value]);

  const handleOnChange = (value: string) => {
    setLimit(value.replace(/,/g, ''));
  };

  return {
    limit,
    handleOnChange,
    isBlocked: !limit,
  };
};
