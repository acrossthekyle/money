'use client';

import Ui from '@/ui';

import { useModel } from './model';
import { getLabel } from './utils';

type Props = {
  isActive: boolean;
  isEditing: boolean;
  onNext: (key: string, value: string) => void;
  type: string;
  value: string;
};

export default function Section({
  children,
  isActive,
  isEditing,
  onNext,
  type,
  value,
}: React.PropsWithChildren<Props>) {
  const { handleOnChange, interest, isBlocked } = useModel(value);

  if (!isActive) {
    return null;
  }

  return (
    <>
      <Ui.Drawer.Body>
        <Ui.Form.Container>
          <Ui.Form.Field>
            <Ui.Form.Label htmlFor="percent">{getLabel(type)}</Ui.Form.Label>
            <Ui.Form.Percent
              canToggle={false}
              isForcedNegative={['vehicle'].includes(type)}
              onChange={handleOnChange}
              value={interest}
            />
            <Ui.Form.Hint>
              Only enter numbers, and a decimal point
            </Ui.Form.Hint>
          </Ui.Form.Field>
        </Ui.Form.Container>
      </Ui.Drawer.Body>
      <Ui.Drawer.Footer>
        <Ui.Components.Button
          isDisabled={isBlocked}
          isPrimary
          onClick={() => onNext('interest', interest)}
        >
          {isEditing ? 'Save & Review' : 'Save & Continue'}
        </Ui.Components.Button>
        {children}
      </Ui.Drawer.Footer>
    </>
  );
};
