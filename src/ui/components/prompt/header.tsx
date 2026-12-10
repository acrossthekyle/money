import tw, { cs } from '@/styles';

type Props = {
  isDestructive?: boolean;
  isLink?: boolean;
  isPlain?: boolean;
  isPositive?: boolean;
  isWarning?: boolean;
};

export default function Header({
  children,
  isDestructive,
  isLink,
  isPlain,
  isPositive,
  isWarning,
}: React.PropsWithChildren<Props>) {
  return (
    <span
      className={
        cs(
          styles.container,
          isDestructive && styles.destructive,
          isLink && styles.link,
          isPlain && styles.plain,
          isPositive && styles.positive,
          isWarning && styles.warning,
        )
      }
    >
      {children}
    </span>
  );
};

const styles = tw({
  container: `
    flex items-center gap-3
    font-medium

    [&_svg]:size-4
  `,
  destructive: `
    [&_svg]:stroke-rose-400
  `,
  link: `
    [&_svg]:stroke-blue-400
  `,
  plain: `
    [&_svg]:stroke-current
  `,
  positive: `
    [&_svg]:stroke-lime-400
  `,
  warning: `
    [&_svg]:stroke-orange-400
  `,
});
