import tw from '@/styles';

export default function Body({ children }: React.PropsWithChildren) {
  return (
    <body className={styles.container}>
      {children}
    </body>
  );
};

const styles = tw({
  container: `
    flex flex-col gap-4
    w-full
    mx-auto
    p-4
    antialiased
    bg-(--background)
    text-(--foreground)
    scroll-smooth
    font-geist

    selection:bg-yellow-300
    selection:text-black
  `,
});
