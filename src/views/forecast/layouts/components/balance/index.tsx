'use client';

import tw from '@/styles';
import type { Holding } from '@/types'
import Ui from '@/ui';
import { currency } from '@/utils';

import { useModel } from './model';
import { balance } from './utils';

type Props = {
  holding: Holding;
};

export default function Balance({ holding }: Props) {
  const { worth } = useModel();

  const { amount, percent, total } = balance(holding, worth);

  return (
    <>
      <p className={styles.balance}>
        {Number(holding.balance) < 0 ? '-' : ''}${currency(holding.balance)}
      </p>
      <Ui.Components.Progress.Container>
        <Ui.Components.Progress.Bar>
          <Ui.Components.Progress.Progress percent={percent} />
        </Ui.Components.Progress.Bar>
        <Ui.Components.Progress.Labels>
          <Ui.Components.Progress.Amount>
            {amount}
          </Ui.Components.Progress.Amount>
          <Ui.Components.Progress.Total>
            {total}
          </Ui.Components.Progress.Total>
        </Ui.Components.Progress.Labels>
      </Ui.Components.Progress.Container>
    </>
  );
};

const styles = tw({
  balance: `
    mb-3
    text-lg
    leading-[1]

    sm:text-base
  `,
})
