'use client';

import { RefreshCw } from 'lucide-react';

import tw from '@/styles';

import { useModel } from './model';

export default function Sync() {
  const { isSyncing } = useModel();

  if (!isSyncing) {
    return null;
  }

  return (
    <RefreshCw className={styles.icon} />
  );
};

const styles = tw({
  icon: `
    absolute top-4 right-4
    size-6
    stroke-2 stroke-current/82.5
    animate-spin

    sm:size-5
  `,
});
