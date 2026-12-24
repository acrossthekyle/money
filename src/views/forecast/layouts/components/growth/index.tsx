import type { CalendarDay, Investment } from '@/types';

import Chart from './chart';
import Table from './table';
import { balancize } from './utils';

type Props = {
  investments: Investment[];
  months: Array<CalendarDay[]>;
};

export default function Growth({ investments, months }: Props) {
  const balances = balancize(months, investments);

  return (
    <>
      <Chart balances={balances} />
      <Table balances={balances} />
    </>
  );
};
