import { format, parseISO } from 'date-fns';

import { DATE_DISPLAY_ABBREVIATED } from '@/constants';
import tw from '@/styles';
import type { CalendarDay, Holding, Investment } from '@/types';
import Ui from '@/ui';

import {
  Balance,
  Dividends,
  Growth,
  Investments,
  Upcoming,
}from './components';

type Props = {
  days: CalendarDay[];
  holding: Holding;
  investments: Investment[];
  months: Array<CalendarDay[]>;
};

export default function Investment({
  days,
  holding,
  investments,
  months,
}: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.column}>
        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header level={2}>
            <Ui.Components.Card.Title>
              Market Value
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              As of {format(parseISO(holding.updated), DATE_DISPLAY_ABBREVIATED)}
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Ui.Components.Card.Content>
            <Balance holding={holding} />
          </Ui.Components.Card.Content>
        </Ui.Components.Card.Container>

        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header>
            <Ui.Components.Card.Title>
              Investments
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              {investments.length} holding{investments.length > 1 ? 's' : ''}
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Investments investments={investments} />
        </Ui.Components.Card.Container>

        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header>
            <Ui.Components.Card.Title>
              Contributions
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              Scheduled transactions
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Upcoming cta="Add Contribution" days={days} />
        </Ui.Components.Card.Container>
      </div>

      <div className={styles.column}>
        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header>
            <Ui.Components.Card.Title>
              Estimated Growth
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              Next 12 months
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Growth investments={investments} months={months} />
        </Ui.Components.Card.Container>
      </div>

      <div className={styles.column}>
        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header>
            <Ui.Components.Card.Title>
              Dividends
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              Projected annual disbursements
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Dividends investments={investments} />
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
