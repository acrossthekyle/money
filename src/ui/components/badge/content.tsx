import tw, { cs } from '@/styles';

type Props = {
  isDanger?: boolean;
};

export default function Content({
  children,
  isDanger = false,
}: React.PropsWithChildren<Props>) {
  return (
    <span
      className={
        cs(
          styles.container,
          isDanger && styles.danger,
        )
      }
    >
      {children}
    </span>
  );
};

const styles = tw({
  container: `
    text-sm
    font-medium

    lg:text-xs
  `,
  danger: `
    text-red-500

    dark:text-rose-400
  `,
});
