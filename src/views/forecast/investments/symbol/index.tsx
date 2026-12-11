import type { Investment } from '@/types';
import Ui from '@/ui';
import { currency } from '@/utils';

type Props = {
  item: Investment;
};

function getInterval(frequency: string) {
  switch (frequency) {
    case 'weekly':
      return 52;
    case 'monthly':
      return 12;
    case 'quarterly':
      return 4;
    case 'annually':
    default:
      return 1;
  }
}

export default function Symbol({ item }: Props) {
  const dividend = item.yield ? ((Number(item.current) * ((item.yield || 0) / 100)) / getInterval(item.dividends)) : null;

  console.log(dividend ? currency(dividend) : 0);

  return (
    <>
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
          ${currency(item.current)} / share
        </Ui.Components.Badge.Content>
      </Ui.Components.Badge.Container>
    </>
  );
};
