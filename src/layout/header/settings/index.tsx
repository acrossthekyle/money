'use client';

import { Settings as Icon } from 'lucide-react';

import tw from '@/styles';

import { useModel } from './model';

export default function Settings() {
  const { handleOnClick } = useModel();

  return (
    <button className={styles.container} onClick={handleOnClick} type="button">
      <Icon className={styles.icon} />
    </button>
  );
};

const styles = tw({
  container: `
    p-2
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
