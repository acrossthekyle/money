import { parseISO } from 'date-fns';

import { MONTHS } from '@/constants';
import type { InvestmentPayout } from '@/types';
import Ui from '@/ui';
import { currency, dateable } from '@/utils';

type Props = {
  payout: InvestmentPayout;
  zone: string;
};

export default function Payout({ payout, zone }: Props) {
  const date = dateable(zone, { date: parseISO(payout.date) });

  return (
    <>
      <h5 className="flex flex-col gap-0.5">
        <Ui.Components.List.Title>
          {MONTHS[Number(date.month) - 1]} {date.year}
        </Ui.Components.List.Title>
        <span className="text-current/62.5 text-sm sm:text-xs">
          ${currency(payout.amount)} / share
        </span>
      </h5>
      <Ui.Components.Badge.Container>
        <Ui.Components.Badge.Content>
          ${currency(payout.total, true)}
        </Ui.Components.Badge.Content>
      </Ui.Components.Badge.Container>
    </>
  );
};
