'use client';

import { useInvestment, useStore } from '@/hooks';

export function useModel() {
  const { onInvestment } = useInvestment();
  const { date, investments } = useStore();

  const handleOnAdd = () => {
    investments.setId('');

    onInvestment();
  };

  const handleOnEdit = (id: string) => {
    investments.setId(id);

    onInvestment();
  };

  return {
    handleOnAdd,
    handleOnEdit,
    investments: investments.selectInvestments(),
    zone: date.selectZone(),
  };
};
