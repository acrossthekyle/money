'use client';

import tw, { cs } from '@/styles';

import Edit from './edit';
import Heading from './heading';
import { useModel } from './model';
import Navigation from './navigation';
import Pin from './pin';
import Portfolio from './portfolio';
import Settings from './settings';
import Theme from './theme';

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
          <div className={cs(styles.bookend, styles.left)}>
            <Edit />
          </div>
          <Navigation date={date} />
          <div className={cs(styles.bookend, styles.right)}>
            <div className={styles.options}>
              <Pin />
              <Theme />
            </div>
          </div>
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

    lg:hidden
  `,
  lower: `
    flex justify-between items-center
    pt-2 px-2
    bg-zinc-200/22.5
    border-t border-current/7.5

    dark:bg-neutral-800/22.5

    lg:border-none
    lg:py-2
    lg:grid
    lg:grid-cols-12
  `,
  bookend: `
    col-span-3
    hidden
    items-center
    text-sm

    sm:text-xs
    lg:flex
  `,
  left: `
    w-28
  `,
  right: `
    justify-end
    w-full
  `,
  options: `
    flex
  `,
});
