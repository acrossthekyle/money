import tw, { cs } from '@/styles';

type Props = {
  isDanger?: boolean;
  isPositive?: boolean;
};

export default function Content({
  children,
  isDanger = false,
  isPositive = false,
}: React.PropsWithChildren<Props>) {
  return (
    <span
      className={
        cs(
          styles.container,
          isDanger && styles.negative,
          isPositive && styles.positive,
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
  negative: `
    text-red-500

    dark:text-rose-400
  `,
  positive: `
    text-green-500

    dark:text-lime-500
  `,
});
