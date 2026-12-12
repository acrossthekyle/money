import type { CalendarDay, Dateable, Holding } from '@/types';
import Ui from '@/ui';

import Days from './days';
import Navigation from './navigation';
import { getTitleAndDescription } from './utils';

type Props = {
  date: Dateable;
  days: CalendarDay[];
  holding: Holding;
};

export default function Calendar({ date, days, holding }: Props) {
  if (holding.kind !== 'financial') {
    return null;
  }

  const { title, description } = getTitleAndDescription(holding.kind);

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
      <Ui.Components.Card.Content>
        <Navigation date={date} />
        <Days date={date} days={days} />
      </Ui.Components.Card.Content>
    </Ui.Components.Card.Container>
  );
};
