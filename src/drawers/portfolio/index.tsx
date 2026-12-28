'use client';

import Ui from '@/ui';

import {
  Add,
  Links,
} from './components';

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
      id="menu-drawer"
      instance={instance}
      isActive={isActive}
      isBase={isBase}
      onBackdrop={onBackdrop}
      onCancel={onCancel}
    >
      <Ui.Drawer.Inner>
        <Ui.Drawer.Content isActive={isActive} isDecked={isDecked} isMenu>
          <Ui.Drawer.Body>
            <Links />
          </Ui.Drawer.Body>
          <Ui.Drawer.Footer>
            <Add />
            <Ui.Components.Button isOutline isSquared onClick={onClose}>
              Close
            </Ui.Components.Button>
            {children}
          </Ui.Drawer.Footer>
        </Ui.Drawer.Content>
      </Ui.Drawer.Inner>
    </Ui.Drawer.Container>
  );
};
