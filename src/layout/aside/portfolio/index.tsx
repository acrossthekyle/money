'use client';

import { Plus, Star } from 'lucide-react';
import Link from 'next/link';

import tw, { cs } from '@/styles';

import Icon from './icon';
import { useModel } from './model';

export default function Portfolio() {
  const { current, handleOnAdd, holdings, pinned } = useModel();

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
              <span className={styles.content}>
                <Icon type={holding.type} /> {holding.name}
              </span>
              {pinned === holding.id && (
                <Star className={styles.star} />
              )}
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
  `,
  upper: `
    flex justify-between items-center
    mb-2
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
    flex items-center justify-between

    sm:text-sm
  `,
  active: `
    font-bold
  `,
  content: `
    flex items-center gap-3
    w-full
  `,
  plus: `
    size-3.5
  `,
  star: `
    size-3.5
    fill-current
    stroke-0
  `,
});
