import tw from '@/styles';

export default function Main({ children }: React.PropsWithChildren) {
  return (
    <div className={styles.container}>
      {children}
    </div>
  );
};

const styles = tw({
  container: `
    flex flex-col items-center justify-center
    h-auto min-h-[calc(100dvh-2.125rem)]
    w-full
  `,
});
