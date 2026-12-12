'use client';

import { Clock, X } from 'lucide-react';

import tw from '@/styles';
import Ui from '@/ui';

import { useModel } from './model';

export default function Drawer() {
  const {
    handleOnConfirm,
    instance,
    isActive,
    isBase,
    isDecked,
    onClose,
  } = useModel();

  return (
    <Ui.Drawer.Container
      id="sync-stale-drawer"
      instance={instance}
      isActive={isActive}
      isBase={isBase}
    >
      <Ui.Drawer.Inner isCard>
        <Ui.Drawer.Content isActive={isActive} isCard isDecked={isDecked}>
          <Ui.Drawer.Body>
            <button className={styles.close} onClick={onClose} type="button">
              <X className={styles.icon} />
            </button>
            <div className={styles.symbol}>
              <Clock className={styles.icon} />
            </div>
            <h2 className={styles.header}>
              Out of Sync
            </h2>
            <p className={styles.paragraph}>
              One or more connections was synced more than one day ago.
            </p>
            <div className={styles.footer}>
              <div className={styles.action}>
                <Ui.Components.Button
                  isPrimary
                  isSquared
                  onClick={handleOnConfirm}
                >
                  Go To Connections
                </Ui.Components.Button>
              </div>
            </div>
          </Ui.Drawer.Body>
        </Ui.Drawer.Content>
      </Ui.Drawer.Inner>
    </Ui.Drawer.Container>
  );
};

const styles = tw({
  close: `
    absolute top-4 right-4
    p-2
  `,
  symbol: `
    relative left-1/2
    -translate-x-1/2
    w-fit
    mb-4 mt-4
    p-2.5
    rounded-xl
    bg-neutral-200/62.5

    dark:bg-neutral-800/62.5
  `,
  icon: `
    size-4
    stroke-2
  `,
  header: `
    mb-4
    text-center
    font-medium
    leading-[1]

    sm:text-sm
  `,
  paragraph: `
    relative left-1/2
    -translate-x-1/2
    w-full max-w-82
    mb-8
    text-center
    text-current/72.5
    leading-[1.65]

    sm:text-sm
    sm:max-w-72
  `,
  footer: `
    flex justify-center
    w-full
    pb-4
  `,
  action: `
    w-fit
  `,
});
