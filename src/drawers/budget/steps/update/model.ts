'use client';

import { useEffect, useState } from 'react';

import { BudgetPutActionInputApplysTo } from '@/types';

export function useModel(isActive: boolean) {
  const [choice, setChoice] = useState(BudgetPutActionInputApplysTo.None);

  useEffect(() => {
    if (!isActive) {
      setChoice(BudgetPutActionInputApplysTo.None);
    }
  }, [isActive]);

  const handleOnChange = (item: BudgetPutActionInputApplysTo) => {
    setChoice(() => choice === item ? BudgetPutActionInputApplysTo.None : item);
  };

  return {
    choice,
    handleOnChange,
    isBlocked: choice === BudgetPutActionInputApplysTo.None,
  };
};
