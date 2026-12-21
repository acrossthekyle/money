import { parseISO } from 'date-fns';

import { MONTHS_FULL } from '@/constants';
import tw from '@/styles';
import type { ValuationArchive } from '@/types';
import Ui from '@/ui';
import { currency, dateable } from '@/utils';

type Props = {
  items: ValuationArchive[];
  zone: string;
};

export default function Chart({ items, zone }: Props) {
  const categories = items.map((item: ValuationArchive) => item.date).reverse();
  const data = items.map((item: ValuationArchive) => Number(item.amount)).reverse();

  return (
    <Ui.Components.Chart.Container>
      <Ui.Components.Chart.Line
        categories={categories}
        markers={[
          {
            seriesIndex: 0,
            dataPointIndex: 0,
          },
          {
            seriesIndex: 0,
            dataPointIndex: items.length - 1,
          },
        ]}
        series={[
          {
            name: '',
            data,
          },
        ]}
        shouldSqueeze
        renderTooltip={(index: number, value: number) => {
          const date = dateable(zone, { date: parseISO(categories[index]) });

          return `
            <div class="${styles.tooltip}">
              <p class="${styles.title}">
                ${MONTHS_FULL[Number(date.month) - 1]} ${date.year}
              </p>
              <span class="${styles.amount}">
                <span class="${styles.prefix}">
                  Balance
                </span>
                <span class="${styles.positive}">
                  $${currency(value)}
                </span>
              </span>
            </div>
          `;
        }}
      />
    </Ui.Components.Chart.Container>
  );
}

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
  positive: `
    text-green-500

    dark:text-lime-500
  `,
});

