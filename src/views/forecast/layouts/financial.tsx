import { format, parseISO } from 'date-fns';

import { DATE_DISPLAY_ABBREVIATED } from '@/constants';
import tw, { cs } from '@/styles';
import type { CalendarDay, Dateable, Holding } from '@/types';
import Ui from '@/ui';

import {
  Balance,
  Balances,
  Calendar,
  Flow,
  Projection,
  Upcoming,
}from './components';

type Props = {
  date: Dateable;
  days: CalendarDay[];
  holding: Holding;
  months: Array<CalendarDay[]>;
};

export default function Financial({
  date,
  days,
  holding,
  months,
}: Props) {
  return (
    <div className={styles.container}>
      <div className={cs(styles.column, 'md:order-1 2xl:order-0')}>
        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header level={2}>
            <Ui.Components.Card.Title>
              Balance
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              Last updated on {format(parseISO(holding.updated), DATE_DISPLAY_ABBREVIATED)}
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Ui.Components.Card.Content>
            <Balance holding={holding} />
          </Ui.Components.Card.Content>
        </Ui.Components.Card.Container>

        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header>
            <Ui.Components.Card.Title>
              Monthly Forecast
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              Balance projection
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Ui.Components.Card.Content>
            <Calendar date={date} days={days} />
          </Ui.Components.Card.Content>
        </Ui.Components.Card.Container>

        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header>
            <Ui.Components.Card.Title>
              Cash Flow
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              Income and expenses
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Flow months={months} />
        </Ui.Components.Card.Container>
      </div>

      <div className={cs(styles.column, 'md:order-2 2xl:order-1')}>
        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header>
            <Ui.Components.Card.Title>
              Transactions
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              Scheduled and upcoming
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Upcoming cta="Add Transaction" days={days} />
        </Ui.Components.Card.Container>
      </div>

      <div className={cs(styles.column, 'md:order-0 2xl:order-2')}>
        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header>
            <Ui.Components.Card.Title>
              Balance Range
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              Lowest to highest
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Balances days={days} />
        </Ui.Components.Card.Container>

        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header>
            <Ui.Components.Card.Title>
              Annual Projection
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              Next 12 months
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Projection months={months} />
        </Ui.Components.Card.Container>
      </div>
    </div>
  );
};

const styles = tw({
  container: `
    flex flex-col gap-4

    md:grid
    md:grid-cols-2
    2xl:grid-cols-3
  `,
  column: `
    flex flex-col gap-4
  `,
});
