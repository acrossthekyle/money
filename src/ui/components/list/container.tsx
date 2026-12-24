import tw from '@/styles';

export default function Container({ children }: React.PropsWithChildren) {
  return (
    <ul className={styles.container}>
      {children}
    </ul>
  );
};

const styles = tw({
  container: `
    relative
    flex flex-col gap-3
    w-full
    p-4
    rounded-xl
    bg-neutral-200/62.5
    overflow-hidden

    sm:text-sm

    dark:bg-neutral-800/62.5
  `,
});
