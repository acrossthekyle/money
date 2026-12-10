import tw from '@/styles';

export default function Body({
  children,
}: React.PropsWithChildren) {
  return (
    <span className={styles.container}>
      {children}
    </span>
  );
};

const styles = tw({
  container: `
    block
    pl-7 pr-6
    text-current/62.5
    truncate

    sm:text-sm
  `,
});
