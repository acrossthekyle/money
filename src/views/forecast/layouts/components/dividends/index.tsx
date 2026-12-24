'use client';

import type { Investment } from '@/types';

import { useModel } from './model';
import Table from './table';

type Props = {
  investments: Investment[];
};

export default function Dividends({ investments }: Props) {
  const { zone } = useModel();

  return (
    <Table items={investments} zone={zone} />
  );
};
