import { Activity, Banknote, Car, CreditCard, Egg, House, LandPlot, PiggyBank, Stethoscope, UserRoundGroup } from 'lucide-react';

import tw from '@/styles';

type Props = {
  type: string;
};

export default function Icon({ type }: Props) {
  if (type === 'credit_card') {
    return (
      <CreditCard className={styles.icon} />
    );
  }

  if (type === 'checking') {
    return (
      <Banknote className={styles.icon} />
    );
  }

  if (type === 'savings') {
    return (
      <PiggyBank className={styles.icon} />
    );
  }

  if (type === 'brokerage') {
    return (
      <Activity className={styles.icon} />
    );
  }

  if (type === 'roth') {
    return (
      <Activity className={styles.icon} />
    );
  }

  if (type === 'traditional') {
    return (
      <Activity className={styles.icon} />
    );
  }

  if (type === '401k') {
    return (
      <Egg className={styles.icon} />
    );
  }

  if (type === 'hsa') {
    return (
      <Stethoscope className={styles.icon} />
    );
  }

  if (type === 'residence') {
    return (
      <House className={styles.icon} />
    );
  }

  if (type === 'vehicle') {
    return (
      <Car className={styles.icon} />
    );
  }

  if (type === 'rental') {
    return (
      <UserRoundGroup className={styles.icon} />
    );
  }

  if (type === 'land') {
    return (
      <LandPlot className={styles.icon} />
    );
  }

  return null;
};

const styles = tw({
  icon: `
    size-3.5
  `,
});
