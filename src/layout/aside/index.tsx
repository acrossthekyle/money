import tw from '@/styles';

import Anchor from './anchor';
import Footer from './footer';
import Portfolio from './portfolio';

export default function Aside() {
  return (
    <aside className={styles.container}>
      <Anchor />
      <Portfolio />
      <Footer />
    </aside>
  );
};

const styles = tw({
  container: `
    hidden
    fixed inset-4 right-auto
    flex-col gap-4
    p-4
    rounded-2xl
    bg-zinc-50
    border border-current/7.5

    dark:bg-neutral-900

    sm:rounded-xl
    lg:flex
    lg:w-68
  `,
});
