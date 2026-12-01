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
      Access Control, Data Retention & Security Policies
    </button>
  );
};

const styles = tw({
  container: `
    flex justify-center
    mt-1
    text-sm !text-center text-current/62.5
    underline underline-offset-4
  `,
});
