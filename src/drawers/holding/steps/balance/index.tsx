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
  const { balance, handleOnChange, isBlocked } = useModel(value);

  if (!isActive) {
    return null;
  }

  const canToggle = ['credit_card'].includes(type);

  return (
    <>
      <Ui.Drawer.Body>
        <Ui.Form.Container>
          <Ui.Form.Field>
            <Ui.Form.Label htmlFor="currency">{getLabel(type)}</Ui.Form.Label>
            <Ui.Form.Currency
              canToggle={canToggle}
              onChange={handleOnChange}
              value={balance}
            />
            <Ui.Form.Hint>
              Only enter numbers, and a decimal point. {canToggle ? 'Tap/click on the "+" sign to switch between positive and negative numbers.' : ''}
            </Ui.Form.Hint>
          </Ui.Form.Field>
        </Ui.Form.Container>
      </Ui.Drawer.Body>
      <Ui.Drawer.Footer>
        <Ui.Components.Button
          isDisabled={isBlocked}
          isPrimary
          onClick={() => onNext('balance', balance)}
        >
          {isEditing ? 'Save & Review' : 'Save & Continue'}
        </Ui.Components.Button>
        {children}
      </Ui.Drawer.Footer>
    </>
  );
};
