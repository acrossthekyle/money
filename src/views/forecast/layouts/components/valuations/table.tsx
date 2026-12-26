import { parseISO } from 'date-fns';

import { MONTHS_FULL } from '@/constants';
import type { ValuationArchive } from '@/types';
import Ui from '@/ui';
import { currency, dateable } from '@/utils';

import { getChange } from '../utils';

type Props = {
  items: ValuationArchive[];
  zone: string;
};

export default function Table({ items, zone }: Props) {
  return (
    <Ui.Components.List.Provider isExpandable>
      <Ui.Components.List.Container>
        {items.map((item: ValuationArchive, index: number) => {
          const date = dateable(zone, { date: parseISO(item.date) });
          const change = getChange(
            index === items.length - 1 ? 0 : Number(items[index + 1].amount),
            index === items.length - 1 ? 0 : Number(item.amount),
            2,
          );

          return (
            <Ui.Components.List.Item key={index}>
              <Ui.Components.List.Heading>
                <Ui.Components.List.Title>
                  ${currency(item.amount, true)}
                </Ui.Components.List.Title>
                <Ui.Components.List.Lid>
                  {MONTHS_FULL[Number(date.month) - 1]} {date.year}
                </Ui.Components.List.Lid>
              </Ui.Components.List.Heading>
              <Ui.Components.Badge.Container>
                <Ui.Components.Badge.Content
                  isDanger={Number(change) < 0}
                  isPositive={Number(change) > 0}
                >
                  {change}%
                </Ui.Components.Badge.Content>
              </Ui.Components.Badge.Container>
            </Ui.Components.List.Item>
          );
        })}
      </Ui.Components.List.Container>
      <Ui.Components.List.Toggle />
    </Ui.Components.List.Provider>
  );
};
