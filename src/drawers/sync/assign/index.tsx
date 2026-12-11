'use client';

import type { Holding } from '@/types';
import Ui from '@/ui'

import { useModel } from './model';

export default function Drawer() {
  const {
    connected,
    connection,
    handleOnCancel,
    handleOnSave,
    handleOnSelect,
    holdings,
    instance,
    isActive,
    isBase,
    isBlocked,
    isDecked,
    isPending,
    selections,
  } = useModel();

  return (
    <Ui.Drawer.Container
      id="sync-assign-drawer"
      instance={instance}
      isActive={isActive}
      isBase={isBase}
    >
      <Ui.Drawer.Inner isModal>
        <Ui.Drawer.Content isActive={isActive} isDecked={isDecked} isModal>
          <Ui.Drawer.Header>
            <Ui.Drawer.Title>
              Assign Connections
            </Ui.Drawer.Title>
            <Ui.Drawer.Lid>
              Choose from the available options
            </Ui.Drawer.Lid>
          </Ui.Drawer.Header>
          <Ui.Drawer.Body>
            <Ui.Form.Container>
              <Ui.Form.Field>
                <Ui.Form.Options>
                  {holdings
                    .filter((holding: Holding) => holding.kind === connection?.type)
                    .map((item: Holding) => (
                      <Ui.Form.Option
                        isActive={selections.includes(item.id)}
                        isDisabled={connected.includes(item.id)}
                        key={item.id}
                        label={item.name}
                        onSelect={() => handleOnSelect(item.id)}
                      />
                    ))
                  }
                </Ui.Form.Options>
              </Ui.Form.Field>
            </Ui.Form.Container>
          </Ui.Drawer.Body>
          <Ui.Drawer.Footer>
            <Ui.Components.Button
              isDisabled={isBlocked || isPending}
              isPrimary
              onClick={handleOnSave}
            >
              Assign & Save
            </Ui.Components.Button>
            <Ui.Components.Button
              isDisabled={isPending}
              isOutline
              onClick={handleOnCancel}
            >
              Cancel
            </Ui.Components.Button>
          </Ui.Drawer.Footer>
        </Ui.Drawer.Content>
      </Ui.Drawer.Inner>
    </Ui.Drawer.Container>
  );
};
