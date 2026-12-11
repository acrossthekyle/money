'use client';

import { RefreshCw } from 'lucide-react';

import tw, { cs } from '@/styles';

import { useModel } from './model';

export default function Sync() {
  const { canSync, handleOnClick, isSyncing } = useModel();

  return (
    <button
      className={styles.container}
      disabled={!canSync || isSyncing}
      onClick={handleOnClick}
      title={!canSync ? 'Refresh available in less than 1 minute' : 'Refresh investments data'}
      type="button"
    >
      <RefreshCw className={cs(styles.icon, isSyncing && styles.spin)} />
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

    not-disabled:hover:bg-(--foreground)/4.5

    disabled:opacity-50
  `,
  icon: `
    size-6
    stroke-2 stroke-current/82.5

    sm:size-5
  `,
  spin: `
    animate-spin
  `,
});
