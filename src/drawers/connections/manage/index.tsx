'use client';

import { RefreshCcwDot, TriangleExclamationPoint } from 'lucide-react';

import tw from '@/styles';
import Ui from '@/ui';

import Disconnect from './disconnect';
import { useModel } from './model';

export default function Drawer() {
  const {
    connection,
    handleOnAssign,
    handleOnDone,
    handleOnSync,
    handleOnType,
    instance,
    isActive,
    isBase,
    isDecked,
    onBackdrop,
    onCancel,
  } = useModel();

  return (
    <Ui.Drawer.Container
      id="sync-manage-drawer"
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
              {connection?.type === '' && (
                <li>
                  <Ui.Components.Prompt.Container onClick={handleOnType}>
                    <Ui.Components.Prompt.Header isWarning>
                      <TriangleExclamationPoint /> Attention Required
                    </Ui.Components.Prompt.Header>
                    <Ui.Components.Prompt.Body>
                      Choose connection type
                    </Ui.Components.Prompt.Body>
                  </Ui.Components.Prompt.Container>
                </li>
              )}
              {(!!connection?.type && connection?.holdings.length === 0) && (
                <li>
                  <Ui.Components.Prompt.Container onClick={handleOnAssign}>
                    <Ui.Components.Prompt.Header isWarning>
                      <TriangleExclamationPoint /> Attention Required
                    </Ui.Components.Prompt.Header>
                    <Ui.Components.Prompt.Body>
                      Assign portfolio items to connection
                    </Ui.Components.Prompt.Body>
                  </Ui.Components.Prompt.Container>
                </li>
              )}
              <li>
                <Ui.Components.Prompt.Container
                  isDisabled={connection?.holdings.length === 0}
                  onClick={handleOnSync}
                >
                  <Ui.Components.Prompt.Header isPlain>
                    <RefreshCcwDot /> Sync {connection?.name}
                  </Ui.Components.Prompt.Header>
                  <Ui.Components.Prompt.Body>
                    Get latest {connection?.type} updates
                  </Ui.Components.Prompt.Body>
                </Ui.Components.Prompt.Container>
              </li>
              <li>
                <Disconnect />
              </li>
            </ul>
          </Ui.Drawer.Body>
          <Ui.Drawer.Footer>
            <Ui.Components.Button isPrimary isSquared onClick={handleOnDone}>
              Done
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
