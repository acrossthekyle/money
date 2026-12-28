'use client';

import tw from '@/styles';
import Ui from '@/ui';

import {
  Financial,
  Investment,
  Property,
} from './layouts';

import { useModel } from './model';

export default function View() {
  const {
    date,
    days,
    holding,
    investments,
    months,
    valuation,
    zone,
  } = useModel();

  if (date === null || !holding) {
    return null;
  }

  if (date.isBeforeToday) {
    return (
      <div className={styles.container}>
        <Ui.Components.Card.Container>
          <p className={styles.no}>
            We don't allow time traveling into the past.
          </p>
        </Ui.Components.Card.Container>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {holding.kind === 'financial' && (
        <Financial
          date={date}
          days={days}
          holding={holding}
          months={months}
        />
      )}
      {holding.kind === 'investment' && (
        <Investment
          days={days}
          holding={holding}
          investments={investments}
          months={months}
        />
      )}
      {holding.kind === 'property' && (
        <Property
          holding={holding}
          valuation={valuation}
          zone={zone}
        />
      )}
    </div>
  );
};

const styles = tw({
  container: `
    flex flex-col gap-4

    lg:ml-72
    xl:ml-96
    2xl:ml-72
  `,
  no: `
    text-center

    sm:text-sm
  `,
});
