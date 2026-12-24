import type { CalendarDay } from '@/types';

import Chart from './chart';
import Table from './table';

type Props = {
  days: CalendarDay[];
};

export default function Balances({ days }: Props) {
  const balances = days
    .filter(({ dateable }) => dateable.isInMonth && !dateable.isBeforeToday)
    .map(({ balance, dateable }: CalendarDay) => ({
      balance,
      dateable,
    }));

  if (balances.length === 0) {
    return null
  }

  const start = balances[0];
  const lowest = balances.reduce((lowest, current) =>
    current.balance < lowest.balance ? current : lowest
  );
  const highest = balances.reduce((highest, current) =>
    current.balance > highest.balance ? current : highest
  );
  const end = balances[balances.length - 1];

  return (
    <>
      <Chart
        data={[
          start.balance,
          lowest.balance,
          highest.balance,
          end.balance,
        ]}
      />
      <Table
        start={balances[0].dateable.isFirstOfMonth ? start : undefined}
        lowest={lowest}
        highest={highest}
        end={end}
      />
    </>
  );
};
