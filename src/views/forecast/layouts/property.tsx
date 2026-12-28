import { parseISO } from 'date-fns';

import tw, { cs } from '@/styles';
import type { Holding, Valuation } from '@/types';
import Ui from '@/ui';
import { dateable } from '@/utils';

import {
  Balance,
  Valuations,
}from './components';

type Props = {
  holding: Holding;
  valuation?: Valuation;
  zone: string;
};

export default function Property({ holding, valuation, zone }: Props) {
  if (!valuation) {
    return null;
  }

  const date = dateable(zone, { date: parseISO(valuation.history[0].date) });

  return (
    <div className={styles.container}>
      <div className={cs(styles.column, 'order-0')}>
        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header level={2}>
            <Ui.Components.Card.Title>
              Estimated Worth
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              As of {date.display}
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Ui.Components.Card.Content>
            <Balance holding={holding} />
          </Ui.Components.Card.Content>
        </Ui.Components.Card.Container>
      </div>

      <div className={cs(styles.column, 'order-1')}>
        <Ui.Components.Card.Container>
          <Ui.Components.Card.Header>
            <Ui.Components.Card.Title>
              Valuation
            </Ui.Components.Card.Title>
            <Ui.Components.Card.Subtitle>
              Historical estimates
            </Ui.Components.Card.Subtitle>
          </Ui.Components.Card.Header>
          <Valuations valuation={valuation} zone={zone} />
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
