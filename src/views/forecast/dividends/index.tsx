'use client';

import type { Holding, Investment } from '@/types';
import Ui from '@/ui';

import { useModel } from './model';
import Table from './table';

type Props = {
  holding: Holding;
  investments: Investment[];
};

export default function Dividends({ holding, investments }: Props) {
  const { zone } = useModel();

  if (holding.kind !== 'investment') {
    return null;
  }

  if (investments.length === 0) {
    return (
      <Ui.Components.Card.Container>
        <Ui.Components.Card.Header>
          <Ui.Components.Card.Title>
            Dividends
          </Ui.Components.Card.Title>
          <Ui.Components.Card.Subtitle>
            There are no investments associated with {holding.name}.
          </Ui.Components.Card.Subtitle>
        </Ui.Components.Card.Header>
      </Ui.Components.Card.Container>
    );
  }

  return (
    <Ui.Components.Card.Container>
      <Ui.Components.Card.Header>
        <Ui.Components.Card.Title>
          Dividends
        </Ui.Components.Card.Title>
        <Ui.Components.Card.Subtitle>
          Projected annual disbursements
        </Ui.Components.Card.Subtitle>
      </Ui.Components.Card.Header>
      <Table items={investments} zone={zone} />
    </Ui.Components.Card.Container>
  );
};
