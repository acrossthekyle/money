'use client';

import type { CalendarDay, Dateable, Holding } from '@/types';
import Ui from '@/ui';

import { useModel } from './model';
import Table from './table';
import { getItems, getTitleAndDescription } from './utils';

type Props = {
  date: Dateable;
  days: CalendarDay[];
  holding: Holding;
};

export default function Upcoming({ date, days, holding }: Props) {
  const { handleOnAdd, handleOnEdit } = useModel();

  if (holding.kind === 'property') {
    return null;
  }

  const iterables = getItems(days);

  const { cta, description, empty, title } = getTitleAndDescription(
    holding.kind,
    iterables.length,
    date,
  );

  if (iterables.length === 0) {
    return (
      <Ui.Components.Card.Container>
        <Ui.Components.Card.Header>
          <Ui.Components.Card.Title>
            {title}
          </Ui.Components.Card.Title>
          <Ui.Components.Card.Subtitle>
            {empty}
          </Ui.Components.Card.Subtitle>
        </Ui.Components.Card.Header>
        <Ui.Components.Button isOutline onClick={handleOnAdd}>
          {cta}
        </Ui.Components.Button>
      </Ui.Components.Card.Container>
    );
  }

  return (
    <Ui.Components.Card.Container>
      <Ui.Components.Card.Header>
        <Ui.Components.Card.Title>
          {title}
        </Ui.Components.Card.Title>
        <Ui.Components.Card.Subtitle>
          {description}
        </Ui.Components.Card.Subtitle>
      </Ui.Components.Card.Header>
      <Table items={iterables} onClick={handleOnEdit} />
      <Ui.Components.Button isOutline onClick={handleOnAdd}>
        {cta}
      </Ui.Components.Button>
    </Ui.Components.Card.Container>
  );
};
