'use client';

import tw from '@/styles';

import Heading from './heading';
import { useModel } from './model';
import Navigation from './navigation';
import Portfolio from './portfolio';
import Settings from './settings';

export default function Header() {
  const { date, holding } = useModel();

  if (date === null || !holding) {
    return null;
  }

  return (
    <header className={styles.container}>
      <div className={styles.inner}>
        <div className={styles.upper}>
          <Portfolio />
          <Heading holding={holding} />
          <Settings />
        </div>
        <div className={styles.lower}>
          <Navigation date={date} />
        </div>
      </div>
    </header>
  );
};

const styles = tw({
  container: `
    mx-auto
    w-full

    xs:max-w-104
    md:max-w-none
    lg:mx-0
    lg:w-auto
    lg:ml-72
    xl:ml-96
    2xl:ml-72
  `,
  inner: `
    relative
    flex flex-col
    w-full
    rounded-2xl
    bg-zinc-50
    border border-current/7.5

    dark:bg-neutral-900

    sm:rounded-xl
  `,
  upper: `
    flex items-start justify-between gap-4
    p-2
  `,
  lower: `
    pt-2 px-2
    bg-zinc-200/22.5
    border-t border-current/7.5

    dark:bg-neutral-800/22.5
  `,
});
