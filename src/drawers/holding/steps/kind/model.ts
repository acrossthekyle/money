'use client';

import { useRouter } from 'next/navigation';

import { useEffect, useState } from 'react';

export function useModel(value: string) {
  const router = useRouter();

  const [kind, setKind] = useState(value);

  useEffect(() => {
    setKind(value);
  }, [value]);

  const handleOnChange = (item: string) => {
    setKind(previous => previous === item ? '' : item);

    router.refresh();
  };

  return {
    handleOnChange,
    isBlocked: !kind,
    kind,
  };
};
