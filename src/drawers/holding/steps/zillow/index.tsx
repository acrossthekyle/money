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
  const { handleOnChange, zillow } = useModel(value);

  if (!isActive) {
    return null;
  }

  return (
    <>
      <Ui.Drawer.Body>
        <Ui.Form.Container>
          <Ui.Form.Field>
            <Ui.Form.Label htmlFor="holding-zillow">
              Do you want to automatically update this property value? If so, enter the Zillow ID (ZPID) below.
            </Ui.Form.Label>
            <Ui.Form.Input
              id="holding-zillow"
              value={zillow}
              maxLength={64}
              name="zillow"
              onChange={handleOnChange}
              placeholder="Eg. 123456789"
              type="text"
            />
            <Ui.Form.Hint>
              Optional, you can find the ZPID in the Zillow URL
            </Ui.Form.Hint>
          </Ui.Form.Field>
        </Ui.Form.Container>
      </Ui.Drawer.Body>
      <Ui.Drawer.Footer>
        <Ui.Components.Button
          isPrimary
          onClick={() => onNext('zillow', zillow)}
        >
          {isEditing ? 'Save & Review' : (zillow ? 'Save & Continue' : 'Skip')}
        </Ui.Components.Button>
        {children}
      </Ui.Drawer.Footer>
    </>
  );
};
