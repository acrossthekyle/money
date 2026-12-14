import tw, { cs } from '@/styles';
import type { Budget, Dateable, Holding } from '@/types';
import Ui from '@/ui';

import { getTitleAndDescription } from './utils';

type Props = {
  budget?: Budget;
  date: Dateable | null;
  holding?: Holding;
  step: number;
  total: number;
};

export default function Heading({
  budget,
  date,
  holding,
  step,
  total,
}: Props) {
  const { description, title } = getTitleAndDescription(
    holding?.kind || '',
    budget,
  );

  if (budget && date) {
    return (
      <>
        <h2 className={styles.header} id="drawer-header">
          {title}
        </h2>
        <p className={styles.lid}>
          <span className={styles.capitalize}>
            {description}
          </span> on {date.display}
        </p>
      </>
    );
  }

  return (
    <>
      <h2 className={styles.header} id="drawer-header">
        {title}
      </h2>
      <p className={cs(styles.lid, styles.spacer)}>
        {step === total ? `Review` : `Step ${step + 1}`}
      </p>
      <Ui.Components.Progress.Container>
        <Ui.Components.Progress.Bar>
          <Ui.Components.Progress.Progress percent={(step/total) * 100} />
        </Ui.Components.Progress.Bar>
      </Ui.Components.Progress.Container>
    </>
  );
};

const styles = tw({
  header: `
    pr-12
    truncate
  `,
  lid: `
    text-current/62.5

    sm:text-sm
  `,
  spacer: `
    mb-3
  `,
  capitalize: `
    capitalize
  `,
});
