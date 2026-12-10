'use client';

import { ArrowRight } from 'lucide-react';

import tw from '@/styles';

type Props = {
  isDisabled?: boolean;
  onClick: () => void;
};

export default function Container({
  children,
  isDisabled,
  onClick,
}: React.PropsWithChildren<Props>) {
  return (
    <button
      className={styles.container}
      disabled={isDisabled}
      onClick={onClick}
      type="button"
    >
      {children}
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

    disabled:opacity-50

    sm:text-sm
  `,
  arrow: `
    absolute top-1/2 right-3
    -translate-y-1/2
    size-4
    stroke-2
  `,
});
