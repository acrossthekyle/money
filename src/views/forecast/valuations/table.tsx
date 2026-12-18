import { parseISO } from 'date-fns';

import { MONTHS_FULL } from '@/constants';
import type { ValuationArchive } from '@/types';
import Ui from '@/ui';
import { currency, dateable } from '@/utils';

type Props = {
  items: ValuationArchive[];
  zone: string;
};

export default function Table({ items, zone }: Props) {
  return (
    <Ui.Components.List.Container>
      {items.map((item: ValuationArchive, index: number) => {
        const date = dateable(zone, { date: parseISO(item.date) });

        return (
          <Ui.Components.List.Item key={index}>
            <Ui.Components.List.Heading>
              <Ui.Components.List.Title>
                {MONTHS_FULL[Number(date.month) - 1]} {date.year}
              </Ui.Components.List.Title>
            </Ui.Components.List.Heading>
            <Ui.Components.Badge.Container>
              <Ui.Components.Badge.Content>
                ${currency(item.amount, true)}
              </Ui.Components.Badge.Content>
            </Ui.Components.Badge.Container>
          </Ui.Components.List.Item>
        );
      })}
    </Ui.Components.List.Container>
  );
};
