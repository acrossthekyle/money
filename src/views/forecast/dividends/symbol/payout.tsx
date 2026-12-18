import { parseISO } from 'date-fns';

import { MONTHS } from '@/constants';
import tw from '@/styles';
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
      <h5 className={styles.heading}>
        <span className={styles.title}>
          {MONTHS[Number(date.month) - 1]} {date.year}
        </span>
        <span className={styles.lid}>
          ${currency(payout.amount)} / Share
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

const styles = tw({
  heading: `
    flex flex-col gap-0.5
  `,
  title: `
    font-medium truncate
  `,
  lid: `
    text-current/62.5

    sm:text-sm
  `,
});
