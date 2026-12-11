'use client';

import { upperFirst } from 'lodash';

import Ui from '@/ui';

import { useModel } from './model';
import { getDefault, getLabel, getPlaceholder } from './utils';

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
  const { handleOnChange, isBlocked, isOptional, name } = useModel(value, type);

  if (!isActive) {
    return null;
  }

  return (
    <>
      <Ui.Drawer.Body>
        <Ui.Form.Container>
          <Ui.Form.Field>
            <Ui.Form.Label htmlFor="holding-name">
              {getLabel(type)}
            </Ui.Form.Label>
            <Ui.Form.Input
              id="holding-name"
              value={name}
              maxLength={64}
              name="name"
              onChange={handleOnChange}
              placeholder={getPlaceholder(type)}
              type="text"
            />
            <Ui.Form.Hint>
              {upperFirst(`${isOptional ? `optional, name will default to "${getDefault(type)}", ` : ''}maximum length is 64 characters`)}
            </Ui.Form.Hint>
          </Ui.Form.Field>
        </Ui.Form.Container>
      </Ui.Drawer.Body>
      <Ui.Drawer.Footer>
        <Ui.Components.Button
          isDisabled={isBlocked}
          isPrimary
          onClick={() => onNext('name', !!name ? name : getDefault(type))}
        >
          {isEditing ? 'Save & Review' : (isOptional ? (!!name ? 'Save & Continue' : 'Skip') : 'Save & Continue')}
        </Ui.Components.Button>
        {children}
      </Ui.Drawer.Footer>
    </>
  );
};
