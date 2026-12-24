'use client';

import type { Investment } from '@/types';
import Ui from '@/ui';

import Symbol from './symbol';

type Props = {
  items: Investment[];
  zone: string;
};

export default function Table({ items, zone }: Props) {
  return (
    <Ui.Components.List.Container>
      {items
        .filter((item: Investment) => item.payouts.length > 0)
        .map((item: Investment) => (
          <Ui.Components.List.Item key={item.id}>
            <Symbol item={item} zone={zone} />
          </Ui.Components.List.Item>
        ))
      }
    </Ui.Components.List.Container>
  );
};
