'use client';

import type { CalendarDay } from '@/types';
import Ui from '@/ui';

import { useModel } from './model';
import Table from './table';
import { getItems } from './utils';

type Props = {
  cta: string;
  days: CalendarDay[];
};

export default function Upcoming({ cta, days }: Props) {
  const { handleOnAdd, handleOnEdit } = useModel();

  const iterables = getItems(days);

  if (iterables.length === 0) {
    return (
      <>
        <Ui.Components.Card.Content>
          <Ui.Components.Card.Subtitle>
            There is nothing scheduled yet.
          </Ui.Components.Card.Subtitle>
        </Ui.Components.Card.Content>
        <Ui.Components.Button isOutline onClick={handleOnAdd}>
          {cta}
        </Ui.Components.Button>
      </>
    );
  }

  return (
    <>
      <Table items={iterables} onClick={handleOnEdit} />
      <Ui.Components.Button isOutline onClick={handleOnAdd}>
        {cta}
      </Ui.Components.Button>
    </>
  );
};
