'use client';

import Ui from '@/ui';

import { useModel } from './model';

type Props = {
  isActive: boolean;
  isEditing: boolean;
  onNext: (key: string, value: string) => void;
  value: string;
};

export default function Section({
  children,
  isActive,
  isEditing,
  onNext,
  value,
}: React.PropsWithChildren<Props>) {
  const { handleOnChange, isBlocked, kind } = useModel(value);

  if (!isActive) {
    return null;
  }

  return (
    <>
      <Ui.Drawer.Body>
        <Ui.Form.Header>What kind of portfolio item is this?</Ui.Form.Header>
        <Ui.Form.Paragraph>Choose from the following:</Ui.Form.Paragraph>
        <Ui.Form.Container>
          <Ui.Form.Field>
            <Ui.Form.Options>
              <Ui.Form.Option
                isActive={kind === 'financial'}
                label="Financial Account"
                onSelect={() => handleOnChange('financial')}
              />
              <Ui.Form.Option
                isActive={kind === 'investment'}
                label="Investment Account"
                onSelect={() => handleOnChange('investment')}
              />
              <Ui.Form.Option
                isActive={kind === 'property'}
                label="Property or Asset"
                onSelect={() => handleOnChange('property')}
              />
            </Ui.Form.Options>
          </Ui.Form.Field>
        </Ui.Form.Container>
      </Ui.Drawer.Body>
      <Ui.Drawer.Footer>
        <Ui.Components.Button
          isDisabled={isBlocked}
          isPrimary
          onClick={() => onNext('kind', kind)}
        >
          {isEditing ? 'Save & Review' : 'Save & Continue'}
        </Ui.Components.Button>
        {children}
      </Ui.Drawer.Footer>
    </>
  );
};
