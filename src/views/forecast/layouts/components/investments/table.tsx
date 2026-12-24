'use client';

import tw from '@/styles';
import type { Investment } from '@/types';
import Ui from '@/ui';
import { currency } from '@/utils';

type Props = {
  items: Investment[];
  onClick: (id: string) => void;
};

export default function Table({ items, onClick }: Props) {
  return (
    <ul className={styles.container}>
      {items.map((item: Investment) => (
        <Ui.Components.List.Item key={item.id}>
          <Ui.Components.Card.Content isInline onClick={() => onClick(item.id)}>
            <Ui.Components.List.Heading>
              <Ui.Components.List.Title>
                {item.symbol}: {item.name}
              </Ui.Components.List.Title>
              <Ui.Components.List.Lid>
                {currency(item.quantity, true)} Shares
              </Ui.Components.List.Lid>
            </Ui.Components.List.Heading>
            <Ui.Components.Badge.Container>
              <Ui.Components.Badge.Content>
                ${currency(item.current)}
              </Ui.Components.Badge.Content>
            </Ui.Components.Badge.Container>
          </Ui.Components.Card.Content >
        </Ui.Components.List.Item>
      ))}
    </ul>
  );
};

const styles = tw({
  container: `
    flex flex-col gap-3

    sm:text-sm
  `,
});
