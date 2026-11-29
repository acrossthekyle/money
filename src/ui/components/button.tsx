import tw, { cs } from '@/styles';

type Props = {
  isDisabled?: boolean;
  isGhost?: boolean;
  isPrimary?: boolean;
  isSquared?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit';
};

export default function Button({
  children,
  isDisabled,
  isGhost,
  isPrimary,
  isSquared,
  onClick,
  type = 'submit',
}: React.PropsWithChildren<Props>) {
  return (
    <button
      className={
        cs(
          styles.container,
          isPrimary && styles.primary,
          isGhost && styles.ghost,
          isSquared ? styles.squared : styles.rounded,
        )
      }
      disabled={isDisabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
};

const styles = tw({
  container: `
    relative
    w-full
    py-1.75 px-3.5
    !text-center
    whitespace-nowrap
    select-none

    motion-safe:duration-300

    disabled:opacity-50
    disabled:!cursor-default

    active:top-0.25

    sm:text-sm
  `,
  rounded: `
    rounded-full
  `,
  squared: `
    rounded-lg
  `,
  primary: `
    bg-(--foreground)
    text-(--background)

    not-disabled:hover:bg-(--foreground)/90
  `,
  ghost: `
    text-(--foreground)
    bg-transparent
    border border-current/17.5

    not-disabled:hover:bg-(--foreground)/4.5

    sm:border-current/10.5
  `,
});
