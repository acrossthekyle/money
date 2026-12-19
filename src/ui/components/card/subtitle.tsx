import tw from '@/styles';

export default function Subtitle({ children }: React.PropsWithChildren) {
  return (
    <span className={styles.container}>
      {children}
    </span>
  );
};

const styles = tw({
  container: `
    text-sm text-current/62.5
    pr-16
  `,
});
