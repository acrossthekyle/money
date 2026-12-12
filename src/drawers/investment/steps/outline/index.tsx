'use client';

import Ui from '@/ui';

import { DIVIDENDS } from '../../constants';
import type { Data } from '../../types';

import Delete from './delete';

type Props = {
  data: Data;
  hasChanged: boolean;
  isActive: boolean;
  onEdit: (section: string) => void;
  onSubmit: () => void;
};

export default function Section({
  children,
  data,
  hasChanged,
  isActive,
  onEdit,
  onSubmit,
}: React.PropsWithChildren<Props>) {
  if (!isActive) {
    return null;
  }

  return (
    <>
      <Ui.Drawer.Body>
        <Ui.Form.Outline>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction onClick={() => onEdit('symbol')}>
              <Ui.Form.OutlineItemHeading>Symbol</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {data.symbol.toUpperCase()}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction onClick={() => onEdit('name')}>
              <Ui.Form.OutlineItemHeading>Name</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText capitalize>
                {data.name}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction onClick={() => onEdit('quantity')}>
              <Ui.Form.OutlineItemHeading>Quantity</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {data.quantity}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction onClick={() => onEdit('dividends')}>
              <Ui.Form.OutlineItemHeading>Dividends</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {DIVIDENDS.find(item => item.value === data.dividends)?.name}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
        </Ui.Form.Outline>
        <div className="mt-4">
          <Delete />
        </div>
      </Ui.Drawer.Body>
      <Ui.Drawer.Footer>
        <Ui.Components.Button
          isDisabled={!hasChanged}
          isPrimary
          onClick={onSubmit}
        >
          Confirm & Update
        </Ui.Components.Button>
        {children}
      </Ui.Drawer.Footer>
    </>
  );
};
