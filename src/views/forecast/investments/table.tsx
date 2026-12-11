'use client';

import type { Investment } from '@/types';
import Ui from '@/ui';
import { currency } from '@/utils';

type Props = {
  items: Investment[];
  onClick: (id: string) => void;
};

export default function Table({ items, onClick }: Props) {
  return (
    <Ui.Components.List.Container>
      {items.map((item: Investment) => (
        <Ui.Components.List.Item key={item.id}>
          <Ui.Components.Card.Content
            isInline
            onClick={() => onClick(item.id)}
          >
            <Ui.Components.List.Heading>
              <Ui.Components.List.Title>
                <strong>{item.symbol}</strong>: {item.name}
              </Ui.Components.List.Title>
              <Ui.Components.List.Lid>
                {currency(item.quantity, true)} Shares
              </Ui.Components.List.Lid>
            </Ui.Components.List.Heading>
            <Ui.Components.Badge.Container>
              <Ui.Components.Badge.Content>
                $0.00 {/* TODO */}
              </Ui.Components.Badge.Content>
            </Ui.Components.Badge.Container>
          </Ui.Components.Card.Content >
        </Ui.Components.List.Item>
      ))}
    </Ui.Components.List.Container>
  );
};
