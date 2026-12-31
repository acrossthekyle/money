import tw from '@/styles';

import Connect from './connect';
import Exit from './exit';
import Policies from './policies';

export default function Footer() {
  return (
    <section aria-label="settings" className={styles.container}>
      <Connect />
      <Exit />
      <Policies />
    </section>
  );
};

const styles = tw({
  container: `
    flex flex-col justify-end gap-4
    mt-auto
  `,
});
