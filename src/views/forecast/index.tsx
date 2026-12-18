'use client';

import tw from '@/styles';

import Balances from './balances';
import Calendar from './calendar';
import Dividends from './dividends';
import Flow from './flow';
import Growth from './growth';
import Header from './header';
import Investments from './investments';
import Projection from './projection';
import Upcoming from './upcoming';
import Valuations from './valuations';

import { useModel } from './model';

export default function View() {
  const { date, days, holding, investments, months } = useModel();

  if (date === null || !holding) {
    return null;
  }

  return (
    <div className={styles.container}>
      <Header days={days} holding={holding} />
      <Investments holding={holding} investments={investments} />
      <Growth holding={holding} investments={investments} months={months} />
      <Dividends holding={holding} investments={investments} />
      <Calendar date={date} days={days} holding={holding} />
      <Upcoming date={date} days={days} holding={holding} />
      <Balances days={days} holding={holding} />
      <Flow date={date} holding={holding} months={months} />
      <Projection holding={holding} months={months} />
      <Valuations holding={holding} />
    </div>
  );
};

const styles = tw({
  container: `
    flex flex-col gap-4
    p-4

    xs:px-0
  `,
});
