'use client';

import { MONTHS_FULL } from '@/constants';
import type { CalendarDay, Dateable, Holding } from '@/types';
import Ui from '@/ui';

import { useModel } from './model';
import Table from './table';
import { getItems } from './utils';

type Props = {
  date: Dateable;
  days: CalendarDay[];
  holding: Holding;
};

export default function Upcoming({ date, days, holding }: Props) {
  const { handleOnAdd, handleOnEdit } = useModel();

  if (holding.kind !== 'financial') {
    return null;
  }

  const iterables = getItems(days);

  if (iterables.length === 0) {
    return (
      <Ui.Components.Card.Container>
        <Ui.Components.Card.Header>
          <Ui.Components.Card.Title>
            Upcoming Transactions
          </Ui.Components.Card.Title>
          <Ui.Components.Card.Subtitle>
            There are no remaining transactions in {MONTHS_FULL[Number(date.month) - 1]}.
          </Ui.Components.Card.Subtitle>
        </Ui.Components.Card.Header>
        <Ui.Components.Button isOutline onClick={handleOnAdd}>
          Add Transaction
        </Ui.Components.Button>
      </Ui.Components.Card.Container>
    );
  }

  return (
    <Ui.Components.Card.Container>
      <Ui.Components.Card.Header>
        <Ui.Components.Card.Title>
          Upcoming Transactions
        </Ui.Components.Card.Title>
        <Ui.Components.Card.Subtitle>
          {iterables.length} remaining
        </Ui.Components.Card.Subtitle>
      </Ui.Components.Card.Header>
      <Table items={iterables} onClick={handleOnEdit} />
      <Ui.Components.Button isOutline onClick={handleOnAdd}>
        Add Transaction
      </Ui.Components.Button>
    </Ui.Components.Card.Container>
  );
};
