'use client';

import { useTheme } from 'next-themes';
import { useState, useEffect } from 'react';

export function useModel() {
  const [isMounted, setIsMounted] = useState(false);

  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleOnTheme = () => {
    const updated = resolvedTheme === 'dark' ? 'light' : 'dark';

    setTheme(updated);
  };

  return {
    handleOnTheme,
    isMounted,
    theme: resolvedTheme,
  };
};
