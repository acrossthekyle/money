'use client';

import { Plus } from 'lucide-react';
import Link from 'next/link';

import tw, { cs } from '@/styles';

import Icon from './icon';
import { useModel } from './model';

export default function Portfolio() {
  const { current, handleOnAdd, holdings } = useModel();

  return (
    <section className={styles.container}>
      <div className={styles.upper}>
        <h2 className={styles.heading}>
          Portfolio
        </h2>
        <button className={styles.add} onClick={handleOnAdd} type="button">
          <Plus className={styles.plus} />
        </button>
      </div>
      <ul className={styles.items}>
        {holdings.map((holding) => (
          <li key={holding.id}>
            <Link
              className={
                cs(
                  styles.link,
                  current === holding.id && styles.active,
                )
              }
              href={`/${holding.id}`}
            >
              <Icon type={holding.type} /> {holding.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

const styles = tw({
  container: `
    flex flex-col
    mt-4
  `,
  upper: `
    flex justify-between items-center
    mb-3
    px-2
  `,
  heading: `
    text-sm text-current/62.5

    sm:text-xs
  `,
  add: `
    p-1
    border border-current/10.5
    rounded-md
  `,
  items: `
    flex flex-col gap-2.75
  `,
  link: `
    relative
    flex items-center gap-3
    w-full
    pl-2

    before:absolute
    before:inset-x-0
    before:-inset-y-1.25
    before:rounded-md
    before:bg-transparent

    motion-safe:before:duration-300
    hover:before:bg-(--foreground)/4.5

    sm:text-sm
  `,
  active: `
    before:!bg-(--foreground)/4.5
  `,
  plus: `
    size-3.5
  `,
});
