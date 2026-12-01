import tw from '@/styles';

type Props = {
  ref?: React.Ref<HTMLFormElement>;
};

export default function Form({
  children,
  ref,
}: React.PropsWithChildren<Props>) {
  return (
    <form className={styles.container} ref={ref}>
      {children}
    </form>
  );
};

const styles = tw({
  container: `
    flex flex-col gap-5
  `,
});
