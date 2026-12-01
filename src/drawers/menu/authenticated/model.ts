'use client';

import { useState } from 'react';

import { useStore } from '@/hooks';

export function useModel() {
  const [isExpanded, setIsExpanded] = useState(false);

  const { sync } = useStore();

  const handleOnToggle = () => {
    setIsExpanded(previous => !previous);
  };

  return {
    canSync: sync.selectCanSync(),
    handleOnToggle,
    isExpanded,
  };
}
