'use client';

import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';

import { MONTHS_FULL } from '@/constants';
import tw, { cs } from '@/styles';
import type { Dateable } from '@/types';

import { useModel } from './model';

type Props = {
  date: Dateable;
};

export default function Navigation({ date }: Props) {
  const {
    handleOnMonth,
    handleOnNext,
    handleOnPrevious,
    handleOnYear,
  } = useModel(date);

  return (
    <nav aria-label="supplementary navigation" className={styles.container}>
      <button
        className={styles.navigate}
        disabled={date.isTodayOrLater}
        onClick={handleOnPrevious}
        title="Previous month"
        type="button"
      >
        <ArrowLeft className={styles.arrow} />
      </button>
      <span className={cs(styles.field, styles.months)}>
        <select
          className={styles.select}
          id="select_month"
          name="month"
          required
          value={Number(date.month) - 1}
          onChange={handleOnMonth}
        >
          {MONTHS_FULL.map((name, index) => (
            <option key={name} value={index}>{name}</option>
          ))}
        </select>
        <span className={cs(styles.mask, styles.month)}>
          <ChevronDown className={styles.chevron} />
          {MONTHS_FULL[Number(date.month) - 1]}
        </span>
      </span>
      <span className={cs(styles.field, styles.years)}>
        <select
          className={styles.select}
          id="select_year"
          name="year"
          required
          value={Number(date.year)}
          onChange={handleOnYear}
        >
          {Array.from({ length: 11 }).map((_, index) => {
            const year = Number(date.today.year) + index;

            return (
              <option key={year} value={year}>
                {year}
              </option>
            );
          })}
        </select>
        <span className={cs(styles.mask, styles.year)}>
          {date.year}
          <ChevronDown className={styles.chevron} />
        </span>
      </span>
      <button
        className={styles.navigate}
        onClick={handleOnNext}
        title="Next month"
        type="button"
      >
        <ArrowRight className={styles.arrow} />
      </button>
    </nav>
  );
};

const styles = tw({
  container: `
    col-span-6
    relative
    grid grid-cols-7 gap-2
    w-full
    mb-2

    md:max-w-84
    md:mx-auto
    lg:w-full
    lg:mb-0
  `,
  navigate: `
    col-span-1
    flex items-center justify-center
    rounded-lg
    bg-transparent

    motion-safe:duration-300

    disabled:opacity-50
    disabled:!cursor-not-allowed

    not-disabled:hover:bg-(--foreground)/4.5
  `,
  arrow: `
    size-5
    stroke-2

    sm:size-4
  `,
  field: `
    relative
    flex items-center justify-center
    rounded-lg
    bg-transparent

    motion-safe:duration-300

    hover:bg-(--foreground)/4.5
  `,
  months: `
    col-span-3
  `,
  years: `
    col-span-2
  `,
  select: `
    relative z-0
    appearance-none
    w-full
    py-1.25
    opacity-0
    cursor-pointer
  `,
  mask: `
    absolute inset-0 z-1
    flex items-center justify-between
    pointer-events-none
    select-none
    px-2

    sm:text-sm
  `,
  chevron: `
    size-5
    stroke-2

    sm:size-4
  `,
});
