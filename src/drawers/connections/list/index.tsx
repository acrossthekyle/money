'use client';

import tw from '@/styles';
import type { Connection as ConnectionType } from '@/types';
import Ui from '@/ui';

import Add from './add';
import Connection from './connection';
import Investments from './investments';
import { useModel } from './model';
import Valuations from './valuations';

export default function Drawer() {
  const {
    connections,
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
      id="sync-connections-drawer"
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
              {connections.map((connection: ConnectionType) => (
                <li key={connection.id}>
                  <Connection connection={connection} />
                </li>
              ))}
              <li>
                <Investments />
              </li>
              <li>
                <Valuations />
              </li>
              <li>
                <Add />
              </li>
            </ul>
          </Ui.Drawer.Body>
          <Ui.Drawer.Footer>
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
