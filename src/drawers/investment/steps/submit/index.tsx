'use client';

import Ui from '@/ui';

import { DIVIDENDS } from '../../constants';
import type { Data } from '../../types';

type Props = {
  data: Data;
  isActive: boolean;
  isPending: boolean;
  onSubmit: () => void;
};

export default function Section({
  children,
  data,
  isActive,
  isPending,
  onSubmit,
}: React.PropsWithChildren<Props>) {
  if (!isActive) {
    return null;
  }

  return (
    <>
      <Ui.Drawer.Body>
        <Ui.Form.Paragraph>
          Review the following before submitting.
        </Ui.Form.Paragraph>
        <Ui.Form.Outline>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction>
              <Ui.Form.OutlineItemHeading>Symbol</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {data.symbol.toUpperCase()}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction>
              <Ui.Form.OutlineItemHeading>Name</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText capitalize>
                {data.name}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction>
              <Ui.Form.OutlineItemHeading>
                Quantity
              </Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {data.quantity}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction>
              <Ui.Form.OutlineItemHeading>
                Dividends
              </Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {DIVIDENDS.find(item => item.value === data.dividends)?.name}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
        </Ui.Form.Outline>
      </Ui.Drawer.Body>
      <Ui.Drawer.Footer>
        <Ui.Components.Button
          isDisabled={isPending}
          isPrimary
          onClick={onSubmit}
        >
          Confirm & Submit
        </Ui.Components.Button>
        {children}
      </Ui.Drawer.Footer>
    </>
  );
};
