'use client';

import { upperFirst } from 'lodash';

import tw from '@/styles';
import type { Holding } from '@/types';

type Props = {
  holding: Holding;
};

export default function Heading({ holding }: Props) {
  return (
    <h1 className={styles.container}>
      <span className={styles.title}>
        {holding.name}
      </span>
      <span className={styles.lid}>
        {upperFirst(holding.kind)} / {upperFirst(holding.type)}
      </span>
    </h1>
  );
};

const styles = tw({
  container: `
    flex flex-col justify-center
    mt-2.5 mb-2
  `,
  title: `
    text-center text-lg
    leading-[1]
    mb-1

    sm:text-base
  `,
  lid: `
    text-center text-sm text-current/62.5
  `,
});
