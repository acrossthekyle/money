import tw from '@/styles';

export default function Title({ children }: React.PropsWithChildren) {
  return (
    <h2 className={styles.container} id="drawer-header">
      {children}
    </h2>
  );
};

const styles = tw({
  container: `
    pr-12
    truncate
  `,
});
