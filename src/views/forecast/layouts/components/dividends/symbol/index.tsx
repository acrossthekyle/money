import tw from '@/styles';
import type { Investment, InvestmentPayout } from '@/types';
import Ui from '@/ui';
import { currency } from '@/utils';

import Payout from './payout';

type Props = {
  item: Investment;
  zone: string;
};

export default function Symbol({ item, zone }: Props) {
  const annually = item.payouts
    .reduce((accumulator: number, payout: InvestmentPayout) =>
      accumulator + Number(payout.total), 0);

  return (
    <div className={styles.container}>
      <Ui.Components.List.Heading>
        <Ui.Components.List.Title>
          {item.symbol}: {item.name}
        </Ui.Components.List.Title>
        <Ui.Components.List.Lid>
          ${currency(annually, true)} annually
        </Ui.Components.List.Lid>
      </Ui.Components.List.Heading>
      <ul className={styles.list}>
        {item.payouts.map((payout: InvestmentPayout) => (
          <li className={styles.item} key={payout.date}>
            <Payout payout={payout} zone={zone} />
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = tw({
  container: `
    w-full
  `,
  list: `
    flex flex-col gap-2
    mt-4
  `,
  item: `
    flex items-center justify-between

    sm:text-sm
  `,
});
