'use client';

import tw from '@/styles';
import Ui from '@/ui';

import { Pin, Theme } from './components';

import { useModel } from './model';

export default function Wrapper({ children }: React.PropsWithChildren) {
  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onBackdrop,
    onCancel,
    onClose,
  } = useModel();

  return (
    <Ui.Drawer.Container
      id="options-drawer"
      instance={instance}
      isActive={isActive}
      isBase={isBase}
      onBackdrop={onBackdrop}
      onCancel={onCancel}
    >
      <Ui.Drawer.Inner isCard>
        <Ui.Drawer.Content isActive={isActive} isCard isDecked={isDecked}>
          <Ui.Drawer.Body>
            <ul className={styles.list}>
              <li>
                <Theme />
              </li>
              <li>
                <Pin />
              </li>
            </ul>
          </Ui.Drawer.Body>
          <Ui.Drawer.Footer>
            {children}
            <Ui.Components.Button isOutline isSquared onClick={onClose}>
              Close
            </Ui.Components.Button>
          </Ui.Drawer.Footer>
        </Ui.Drawer.Content>
      </Ui.Drawer.Inner>
    </Ui.Drawer.Container>
  );
};

const styles = tw({
  list: `
    flex flex-col gap-4
  `,
});
