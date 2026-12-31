'use client';

import tw from '@/styles';

import { useModel } from './model';

export default function Policies() {
  const { handleOnClick } = useModel();

  return (
    <button
      className={styles.container}
      onClick={handleOnClick}
      type="button"
    >
      Compliance Policies
    </button>
  );
};

const styles = tw({
  container: `
    flex justify-center
    text-sm !text-center text-current/62.5
    underline underline-offset-4

    sm:text-xs
  `,
});
