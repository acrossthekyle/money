'use client';

import { format, isBefore, parseISO } from 'date-fns';
import { Info } from 'lucide-react';

import { DATE_DISPLAY } from '@/constants';
import type { Budget, Dateable, Holding } from '@/types';
import Ui from '@/ui';
import { currency } from '@/utils';

import { CATEGORIES, SCHEDULES } from '../../constants';
import type { Data } from '../../types';

type Props = {
  budget?: Budget;
  data: Data;
  date: Dateable | null;
  hasChanged: boolean;
  holding: string;
  holdings: Holding[];
  isActive: boolean;
  onContinue: () => void;
  onDelete: () => void;
  onEdit: (section: string) => void;
  onManage: (id?: string) => void;
};

export default function Section({
  budget,
  children,
  data,
  date,
  hasChanged,
  holding,
  holdings,
  isActive,
  onContinue,
  onDelete,
  onEdit,
  onManage,
}: React.PropsWithChildren<Props>) {
  if (!isActive) {
    return null;
  }

  const hasStarted = !!data.start && date ? isBefore(parseISO(String(data.start)), date.today.date) : false;
  const start = !!data.start ? format(parseISO(String(data.start)), DATE_DISPLAY) : '';

  const isOrigin = data.parent === holding;
  const from = holdings.find(
    item => item.id === (
      isOrigin
        ? (data.type === 'debit' ? holding : data.transferee)
        : (data.type === 'debit' ? data.parent : data.transferee)
    )
  );
  const to = holdings.find(item => item.id === (data.type === 'debit' ? data.transferee : data.parent));
  const parent = holdings.find(item => item.id === data.parent);

  return (
    <>
      <Ui.Drawer.Body>
        <Ui.Form.Outline>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction
              onClick={isOrigin ? () => onEdit('amount') : undefined}
            >
              <Ui.Form.OutlineItemHeading>Amount</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                ${currency(data.amount)}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction
              onClick={isOrigin ? () => onEdit('name') : undefined}
            >
              <Ui.Form.OutlineItemHeading>Name</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {data.name}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction
              onClick={isOrigin ? () => onEdit('transferee') : undefined}
            >
              <Ui.Form.OutlineItemHeading>Is Transfer</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {data.transferee ? (
                  <>
                    {`Yes, from ${from?.name} to ${to?.name}`}
                  </>
                ) : 'No'}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction
              isDisabled={hasStarted}
              onClick={isOrigin ? () => onEdit('start') : undefined}
              title={hasStarted ? `Transaction started on ${start}` : undefined}
            >
              <Ui.Form.OutlineItemHeading>
                {hasStarted ? 'Started' : 'Starts'} on
              </Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {!!data.start ? start : 'No date specified'}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction
              onClick={isOrigin ? () => onEdit('schedule') : undefined}
            >
              <Ui.Form.OutlineItemHeading>Repeats</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {SCHEDULES.find(item => item.value === data.schedule)?.name}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction
              onClick={isOrigin ? () => onEdit('end') : undefined}
            >
              <Ui.Form.OutlineItemHeading>Ends on</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {!!data.end ? format(parseISO(data.end), DATE_DISPLAY) : 'No date specified'}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
          <Ui.Form.OutlineItem>
            <Ui.Form.OutlineAction
              onClick={isOrigin ? () => onEdit('category') : undefined}
            >
              <Ui.Form.OutlineItemHeading>Categorized as</Ui.Form.OutlineItemHeading>
              <Ui.Form.OutlineItemText>
                {CATEGORIES.find(item => item.value === data.category)?.name}
              </Ui.Form.OutlineItemText>
            </Ui.Form.OutlineAction>
          </Ui.Form.OutlineItem>
        </Ui.Form.Outline>
        <div className="mt-4">
          {isOrigin ? (
            <Ui.Components.Prompt.Container onClick={onDelete}>
              <Ui.Components.Prompt.Header isDestructive>
                <Info /> Danger Zone
              </Ui.Components.Prompt.Header>
              <Ui.Components.Prompt.Body>
                Delete transaction and update forecast
              </Ui.Components.Prompt.Body>
            </Ui.Components.Prompt.Container>
          ) : (
            <Ui.Components.Prompt.Container
              onClick={() => onManage(parent?.id)}
            >
              <Ui.Components.Prompt.Header isPlain>
                <Info /> Managed via
              </Ui.Components.Prompt.Header>
              <Ui.Components.Prompt.Body>
                {parent?.name}
              </Ui.Components.Prompt.Body>
            </Ui.Components.Prompt.Container>
          )}
        </div>
      </Ui.Drawer.Body>
      <Ui.Drawer.Footer>
        <Ui.Components.Button
          isDisabled={!hasChanged}
          isPrimary
          onClick={onContinue}
        >
          {budget?.schedule === 'once' ? 'Confirm & Update' : 'Next'}
        </Ui.Components.Button>
        {children}
      </Ui.Drawer.Footer>
    </>
  );
};
