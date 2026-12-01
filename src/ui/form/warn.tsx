'use client';

import { ArrowRight, TriangleExclamationPoint } from 'lucide-react';

import tw from '@/styles';

type Props = {
  onClick: () => void;
  title?: string;
};

export default function Warn({
  children,
  onClick,
  title = 'Warning',
}: React.PropsWithChildren<Props>) {
  return (
    <button
      className={styles.container}
      onClick={onClick}
      type="button"
    >
      <span className={styles.header}>
        <TriangleExclamationPoint className={styles.icon} /> {title}
      </span>
      <span className={styles.body}>
        {children}
      </span>
      <ArrowRight className={styles.arrow} />
    </button>
  );
};

const styles = tw({
  container: `
    relative
    flex flex-col gap-1
    w-full
    p-3
    rounded-xl
    select-none
    bg-zinc-200/32.5
    text-left

    motion-safe:duration-300

    dark:bg-zinc-800/42.5

    hover:bg-zinc-200/62.5
    hover:dark:bg-zinc-800/62.5

    sm:text-sm
  `,
  header: `
    flex items-center gap-3
    font-medium
  `,
  icon: `
    size-4
    stroke-orange-400
  `,
  body: `
    block
    pl-7 pr-6
    text-current/62.5
    truncate

    sm:text-sm
  `,
  arrow: `
    absolute top-1/2 right-3
    -translate-y-1/2
    size-4
    stroke-2
  `,
});
