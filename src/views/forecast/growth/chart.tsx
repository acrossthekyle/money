import { MONTHS_FULL } from '@/constants';
import tw from '@/styles';
import Ui from '@/ui';
import { currency } from '@/utils';

import type { Balances } from './types';

type Props = {
  balances: Balances[];
};

export default function Chart({ balances }: Props) {
  const categories = balances.map(({ month }) => MONTHS_FULL[month]);
  const data = balances.map((item) => item.end);

  return (
    <Ui.Components.Chart.Container>
      <Ui.Components.Chart.Column
        categories={categories}
        series={[
          {
            name: '',
            data,
          },
        ]}
        renderTooltip={({ pointIndex, value }) => {
          const title = `${MONTHS_FULL[balances[pointIndex].month]} ${balances[pointIndex].year}`;

          return `
            <div class="${styles.tooltip}">
              <p class="${styles.title}">${title}</p>
              <span class="${styles.amount}">
                <span class="${styles.prefix}">Est. Balance</span>
                <span class="${value > 0 ? styles.positive : styles.negative}">
                  $${currency(value, true)}
                </span>
              </span>
            </div>
          `;
        }}
      />
    </Ui.Components.Chart.Container>
  );
};

const styles = tw({
  tooltip: `
    flex flex-col gap-0.5
    p-2
    bg-(--background)
    text-(--foreground)
    rounded-lg
  `,
  title: `
    text-sm
    capitalize

    sm:text-xs
  `,
  amount: `
    flex justify-between gap-6
    text-sm

    sm:text-xs
  `,
  prefix: `
    text-current/62.5
  `,
  negative: `
    text-red-400

    dark:text-rose-400
  `,
  positive: `
    text-green-500

    dark:text-lime-500
  `,
});

