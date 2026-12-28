import tw from '@/styles';

export default function Main({ children }: React.PropsWithChildren) {
  return (
    <main className={styles.container}>
      {children}
    </main>
  );
};

const styles = tw({
  container: `
    mx-auto
    w-full
    rounded-2xl

    xs:max-w-104
    md:max-w-none
    md:max-w-4xl
    xl:max-w-7xl
  `,
});
