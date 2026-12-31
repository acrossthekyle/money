'use client';

import { Sun, MoonStar } from 'lucide-react';

import tw from '@/styles';
import Ui from '@/ui';

import { useModel } from './model';

export default function Theme() {
  const { handleOnTheme, isMounted, theme } = useModel();

  if (!isMounted) {
    return null;
  }

  return (
    <Ui.Components.Button isGhost isSquared onClick={handleOnTheme} type="button">
      {theme === 'dark' && <Sun className={styles.icon} />}
      {theme === 'light' && <MoonStar className={styles.icon} />}
    </Ui.Components.Button>
  );
};

const styles = tw({
  icon: `
    size-4
  `,
});
