import tw, { cs } from '@/styles';

type Props = {
  className: string;
};

export default function Wrapper({
  children,
  className,
}: React.PropsWithChildren<Props>) {
  return (
    <html
      className={cs(className, styles.container)}
      lang="en-US"
      suppressHydrationWarning
    >
      {children}
    </html>
  );
};

const styles = tw({
  container: `
    h-auto

    md:px-4
    md:bg-zinc-50
    md:dark:bg-neutral-900
  `,
});
