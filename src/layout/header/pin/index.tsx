'use client';

import { Star } from 'lucide-react';

import tw, { cs } from '@/styles';
import Ui from '@/ui';

import { useModel } from './model';

export default function Pin() {
  const { handleOnChange, isActive } = useModel();

  return (
    <Ui.Components.Button isGhost isSquared onClick={handleOnChange} type="button">
      <Star className={cs(styles.icon, isActive && styles.filled)} />
    </Ui.Components.Button>
  );
};

const styles = tw({
  icon: `
    size-4
  `,
  filled: `
    fill-current
  `,
});
