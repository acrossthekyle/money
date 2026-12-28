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
    border-current/7.5

    dark:border-current/14.5

    xs:max-w-104
    xs:px-4
    md:max-w-none
    md:border
    md:max-w-4xl
    xl:max-w-7xl
  `,
});
