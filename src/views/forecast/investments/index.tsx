'use client';

import type { Holding, Investment } from '@/types';
import Ui from '@/ui';

import { useModel } from './model';
import Sync from './sync';
import Table from './table';

type Props = {
  holding: Holding;
  investments: Investment[];
};

export default function Investments({ holding, investments }: Props) {
  const { handleOnAdd, handleOnEdit } = useModel();

  if (holding.kind !== 'investment') {
    return null;
  }

  if (investments.length === 0) {
    return (
      <Ui.Components.Card.Container>
        <Ui.Components.Card.Header>
          <Ui.Components.Card.Title>
            Investments
          </Ui.Components.Card.Title>
          <Ui.Components.Card.Subtitle>
            There are no investments associated with {holding.name}.
          </Ui.Components.Card.Subtitle>
        </Ui.Components.Card.Header>
        <Ui.Components.Button isOutline onClick={handleOnAdd}>
          Add Investment
        </Ui.Components.Button>
      </Ui.Components.Card.Container>
    );
  }

  return (
    <Ui.Components.Card.Container>
      <Ui.Components.Card.Header>
        <Ui.Components.Card.Title>
          Investments
        </Ui.Components.Card.Title>
        <Ui.Components.Card.Subtitle>
          {investments.length} holding{investments.length > 1 ? 's' : ''}
        </Ui.Components.Card.Subtitle>
      </Ui.Components.Card.Header>
      <Sync />
      <Table items={investments} onClick={handleOnEdit} />
      {investments.length < 15 && (
        <Ui.Components.Button isOutline onClick={handleOnAdd}>
          Add Investment
        </Ui.Components.Button>
      )}
    </Ui.Components.Card.Container>
  );
};
