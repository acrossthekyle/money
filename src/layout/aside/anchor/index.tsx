import { Stone } from 'lucide-react';

import tw from '@/styles';

export default function Anchor() {
  return (
    <p className={styles.container}>
      <Stone className={styles.stone} />
      Basalt
    </p>
  );
};

const styles = tw({
  container: `
    flex items-center justify-start gap-2.5
    pl-2
    font-medium
  `,
  stone: `
    size-4.5
  `,
});
