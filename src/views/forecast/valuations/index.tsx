import type { Holding } from '@/types';
import Ui from '@/ui';

import Chart from './chart';
import Table from './table';
import { useModel } from './model';

type Props = {
  holding: Holding;
};

export default function Valuations({ holding }: Props) {
  const { valuation, zone } = useModel();

  if (
    holding.kind !== 'property' &&
    !['residence', 'rental', 'land'].includes(holding.type)
  ) {
    return null;
  }

  if (!valuation) {
    return null;
  }

  return (
    <Ui.Components.Card.Container>
      <Ui.Components.Card.Header>
        <Ui.Components.Card.Title>
          Valuation
        </Ui.Components.Card.Title>
        <Ui.Components.Card.Subtitle>
          Historical estimates
        </Ui.Components.Card.Subtitle>
      </Ui.Components.Card.Header>
      <Chart items={valuation.history} zone={zone} />
      <Ui.Components.Card.Content>
        <Table items={valuation.history} zone={zone} />
      </Ui.Components.Card.Content>
    </Ui.Components.Card.Container>
  );
};
