import tw from '@/styles';
import Ui from '@/ui';
import { currency } from '@/utils';

type Props = {
  data: number[];
};

export default function Chart({ data }: Props) {
  const categories = ['starting', 'lowest', 'highest', 'ending'];

  return (
    <Ui.Components.Chart.Container>
      <Ui.Components.Chart.Line
        categories={categories}
        markers={Array.from({ length: 4 }, (_, index: number) => ({
          seriesIndex: 0,
          dataPointIndex: index,
          size: 4,
          fillColor: 'var(--background)',
          strokeColor: 'var(--foreground)',
        }))}
        series={[
          {
            name: '',
            data,
          },
        ]}
        renderTooltip={(index: number, value: number) => {
          return `
            <div class="${styles.tooltip}">
              <p class="${styles.title}">
                ${categories[index]}
              </p>
              <span class="${styles.amount}">
                <span class="${styles.prefix}">
                  Balance
                </span>
                <span class="${value > 0 ? styles.positive : styles.negative}">
                  $${currency(value)}
                </span>
              </span>
            </div>
          `;
        }}
      />
    </Ui.Components.Chart.Container>
  );
}

const styles = tw({
  tooltip: `
    flex flex-col gap-0.5
    p-2
    bg-(--background)
    text-(--foreground)
    rounded-lg
  `,
  title: `
    text-sm
    capitalize

    sm:text-xs
  `,
  amount: `
    flex justify-between gap-6
    text-sm

    sm:text-xs
  `,
  prefix: `
    text-current/62.5
  `,
  negative: `
    text-red-400

    dark:text-rose-400
  `,
  positive: `
    text-green-500

    dark:text-lime-500
  `,
});

