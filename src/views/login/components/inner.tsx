import tw from '@/styles';

export default function Inner({ children }: React.PropsWithChildren) {
  return (
    <div className={styles.container}>
      {children}
    </div>
  );
};

const styles = tw({
  container: `
    w-full
    py-4

    xs:max-w-90
  `,
});
