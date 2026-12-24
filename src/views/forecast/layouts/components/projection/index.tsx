import type { CalendarDay } from '@/types';

import Chart from './chart';
import Table from './table';
import { balancize } from './utils';

type Props = {
  months: Array<CalendarDay[]>;
};

export default function Projection({ months }: Props) {
  const balances = balancize(months);

  return (
    <>
      <Chart balances={balances} />
      <Table balances={balances} />
    </>
  );
};
