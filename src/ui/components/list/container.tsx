'use client';

import { useContext } from 'react';

import tw, { cs } from '@/styles';

import { Context } from './context';

export default function Container({ children }: React.PropsWithChildren) {
  const context = useContext(Context);

  if (context === null) {
    throw new Error('list context not ready');
  }

  return (
    <ul
      className={
        cs(
          styles.container,
          context.isExpandable && styles.expandable,
          context.isExpanded && styles.expanded,
        )
      }
    >
      {children}
    </ul>
  );
};

const styles = tw({
  container: `
    relative
    flex flex-col gap-3
    w-full
    p-4
    rounded-xl
    bg-neutral-200/62.5
    overflow-hidden

    sm:text-sm

    dark:bg-neutral-800/62.5
  `,
  expandable: `
    max-h-68
    overflow-hidden

    sm:max-h-60
  `,
  expanded: `
    !max-h-none
  `,
});
