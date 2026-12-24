import { parseISO } from 'date-fns';

import tw from '@/styles';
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
  );
};

const styles = tw({
  container: `
    flex flex-col gap-4
  `,
});
