'use client';

import type { Investment } from '@/types';
import Ui from '@/ui';

import Symbol from './symbol';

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
            <Symbol item={item} />
          </Ui.Components.Card.Content >
        </Ui.Components.List.Item>
      ))}
    </Ui.Components.List.Container>
  );
};
