import type { CalendarDay, Holding, Investment } from '@/types';
import Ui from '@/ui';

import Chart from './chart';
import Table from './table';
import { balancize } from './utils';

type Props = {
  holding: Holding;
  investments: Investment[];
  months: Array<CalendarDay[]>;
};

export default function Growth({ holding, investments, months }: Props) {
  if (holding.kind !== 'investment') {
    return null;
  }

  const balances = balancize(months, investments);

  return (
    <Ui.Components.Card.Container>
      <Ui.Components.Card.Header>
        <Ui.Components.Card.Title>
          Estimated Growth
        </Ui.Components.Card.Title>
        <Ui.Components.Card.Subtitle>
          Next 12 months
        </Ui.Components.Card.Subtitle>
      </Ui.Components.Card.Header>
      <Chart balances={balances} />
      <Ui.Components.Card.Content>
        <Table balances={balances} />
      </Ui.Components.Card.Content>
    </Ui.Components.Card.Container>
  );
};
