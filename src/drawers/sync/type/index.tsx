'use client';

import Ui from '@/ui'

import { useModel } from './model';

export default function Drawer() {
  const {
    connection,
    handleOnCancel,
    handleOnSave,
    handleOnSelect,
    instance,
    isActive,
    isBase,
    isBlocked,
    isDecked,
    isPending,
    selection,
  } = useModel();

  return (
    <Ui.Drawer.Container
      id="sync-type-drawer"
      instance={instance}
      isActive={isActive}
      isBase={isBase}
    >
      <Ui.Drawer.Inner isModal>
        <Ui.Drawer.Content isActive={isActive} isDecked={isDecked} isModal>
          <Ui.Drawer.Header>
            <Ui.Drawer.Title>
              {connection?.name} Connection
            </Ui.Drawer.Title>
            <Ui.Drawer.Lid>
              What type of connection is it?
            </Ui.Drawer.Lid>
          </Ui.Drawer.Header>
          <Ui.Drawer.Body>
            <Ui.Form.Container>
              <Ui.Form.Field>
                <Ui.Form.Options>
                  <Ui.Form.Option
                    isActive={selection === 'financial'}
                    label="Financial"
                    onSelect={() => handleOnSelect('financial')}
                  />
                  <Ui.Form.Option
                    isActive={selection === 'investment'}
                    label="Investment"
                    onSelect={() => handleOnSelect('investment')}
                  />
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
              Update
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
