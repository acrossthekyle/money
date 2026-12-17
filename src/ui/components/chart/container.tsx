import tw from '@/styles';

export default function Container({ children }: React.PropsWithChildren) {
  return (
    <div className={styles.container}>
      {children}
    </div>
  );
}

const styles = tw({
  container: `
    relative
    h-32 w-full
    select-none
    touch-none
    overflow-hidden

    before:absolute
    before:inset-0
    before:bg-[linear-gradient(to_right,transparent_calc(50%-0.5px),var(--foreground)_calc(50%-0.5px),var(--foreground)_calc(50%+0.5px),transparent_calc(50%+0.5px)),linear-gradient(to_bottom,transparent_calc(50%-0.5px),var(--foreground)_calc(50%-0.5px),var(--foreground)_calc(50%+0.5px),transparent_calc(50%+0.5px))]
    before:bg-[size:0.925rem_0.925rem]
    before:bg-center
    before:bg-round
    before:opacity-[0.105]
  `,
});

