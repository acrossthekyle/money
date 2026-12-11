import tw, { cs } from '@/styles';
import type { Investment } from '@/types';
import Ui from '@/ui';

type Props = {
  investment?: Investment;
  step: number;
  total: number;
};

export default function Heading({
  investment,
  step,
  total,
}: Props) {
  if (investment) {
    return (
      <>
        <h2 className={styles.header} id="drawer-header">
          {investment.symbol}: {investment.name}
        </h2>
        <p className={styles.lid}>
          Edit investment
        </p>
      </>
    );
  }

  return (
    <>
      <h2 className={styles.header} id="drawer-header">
        Add Investment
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
