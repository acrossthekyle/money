'use client';

import Ui from '@/ui';

import { getKindName } from '../../utils';

import { useModel } from './model';

type Props = {
  isActive: boolean;
  isEditing: boolean;
  kind: string;
  onNext: (key: string, value: string) => void;
  value: string;
};

export default function Section({
  children,
  isActive,
  isEditing,
  kind,
  onNext,
  value,
}: React.PropsWithChildren<Props>) {
  const { handleOnChange, isBlocked, type } = useModel(value);

  if (!isActive) {
    return null;
  }

  return (
    <>
      <Ui.Drawer.Body>
        <Ui.Form.Header>What type of {getKindName(kind)} is this?</Ui.Form.Header>
        <Ui.Form.Paragraph>Choose from the following:</Ui.Form.Paragraph>
        <Ui.Form.Container>
          <Ui.Form.Field>
            <Ui.Form.Options>
              {kind === 'financial' && (
                <>
                  <Ui.Form.Option
                    isActive={type === 'credit_card'}
                    label="Credit Card"
                    onSelect={() => handleOnChange('credit_card')}
                  />
                  <Ui.Form.Option
                    isActive={type === 'savings'}
                    label="Savings Account"
                    onSelect={() => handleOnChange('savings')}
                  />
                  <Ui.Form.Option
                    isActive={type === 'checking'}
                    label="Checking Account"
                    onSelect={() => handleOnChange('checking')}
                  />
                </>
              )}
              {kind === 'investment' && (
                <>
                  <Ui.Form.Option
                    isActive={type === 'brokerage'}
                    label="Taxable Brokerage Account"
                    onSelect={() => handleOnChange('brokerage')}
                  />
                  <Ui.Form.Option
                    isActive={type === 'roth'}
                    label="Roth IRA Account"
                    onSelect={() => handleOnChange('roth')}
                  />
                  <Ui.Form.Option
                    isActive={type === 'traditional'}
                    label="Traditional IRA Account"
                    onSelect={() => handleOnChange('traditional')}
                  />
                  <Ui.Form.Option
                    isActive={type === '401k'}
                    label="401k Retirement Account"
                    onSelect={() => handleOnChange('401k')}
                  />
                  <Ui.Form.Option
                    isActive={type === 'hsa'}
                    label="Health Savings Account"
                    onSelect={() => handleOnChange('hsa')}
                  />
                </>
              )}
              {kind === 'property' && (
                <>
                  <Ui.Form.Option
                    isActive={type === 'residence'}
                    label="Residence"
                    onSelect={() => handleOnChange('residence')}
                  />
                  <Ui.Form.Option
                    isActive={type === 'vehicle'}
                    label="Motor Vehicle"
                    onSelect={() => handleOnChange('vehicle')}
                  />
                  <Ui.Form.Option
                    isActive={type === 'rental'}
                    label="Rental Property"
                    onSelect={() => handleOnChange('rental')}
                  />
                  <Ui.Form.Option
                    isActive={type === 'land'}
                    label="Land Asset"
                    onSelect={() => handleOnChange('land')}
                  />
                </>
              )}
            </Ui.Form.Options>
          </Ui.Form.Field>
        </Ui.Form.Container>
      </Ui.Drawer.Body>
      <Ui.Drawer.Footer>
        <Ui.Components.Button
          isDisabled={isBlocked}
          isPrimary
          onClick={() => onNext('type', type)}
        >
          {isEditing ? 'Save & Review' : 'Save & Continue'}
        </Ui.Components.Button>
        {children}
      </Ui.Drawer.Footer>
    </>
  );
};
