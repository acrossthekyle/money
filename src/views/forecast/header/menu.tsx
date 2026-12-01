'use client';

import { EllipsisVertical } from 'lucide-react';

import tw from '@/styles';

type Props = {
  onClick: () => void;
};

export default function Menu({ onClick }: Props) {
  return (
    <button className={styles.container} onClick={onClick} type="button">
      <EllipsisVertical className={styles.icon} />
    </button>
  );
};

const styles = tw({
  container: `
    absolute top-4 right-4
    p-2
    border border-current/10.5
    rounded-lg
    bg-transparent

    motion-safe:duration-300

    hover:bg-(--foreground)/4.5
  `,
  icon: `
    size-6
    stroke-2 stroke-current/82.5

    sm:size-5
  `,
});
