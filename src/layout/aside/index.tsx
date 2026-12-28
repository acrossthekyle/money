import tw from '@/styles';

import Anchor from './anchor';
import Portfolio from './portfolio';

export default function Aside() {
  return (
    <aside className={styles.container}>
      <Anchor />
      <Portfolio />
    </aside>
  );
};

const styles = tw({
  container: `
    hidden
    fixed inset-4 right-auto
    flex flex-col gap-4
    p-4
    rounded-2xl
    bg-zinc-50
    border border-current/7.5

    dark:bg-neutral-900

    sm:rounded-xl
    lg:block
    lg:w-68
    xl:w-92
    2xl:w-68
  `,
});
