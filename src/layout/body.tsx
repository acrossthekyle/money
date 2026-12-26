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
    flex flex-col
    w-full
    mx-auto
    antialiased
    bg-(--background)
    text-(--foreground)
    scroll-smooth
    font-geist
    rounded-2xl
    border-current/7.5

    dark:border-current/14.5

    selection:bg-yellow-300
    selection:text-black

    md:max-w-4xl
    md:my-4
    md:border
    xl:max-w-7xl
  `,
});
