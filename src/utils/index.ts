import { TZDate } from '@date-fns/tz';
import {
  format,
  getYear,
  getMonth,
  getDate,
  parseISO,
  isBefore,
  isFirstDayOfMonth,
  isThisMonth,
  isToday,
} from 'date-fns';

import { DATE_DISPLAY_ABBREVIATED, DATE_ISO } from '@/constants';
import type { Dateable, Holding } from '@/types';

export function pad(index: number, padding: number = 2) {
  return String(index).padStart(padding, '0');
};

export function currency(value: number | string, isCompact?: boolean, isCondensed?: boolean) {
  return new Intl.NumberFormat('en', {
    notation: isCondensed ? 'compact' : 'standard',
    minimumFractionDigits: isCompact ? 0 : 2,
    maximumFractionDigits: isCompact ? 0 : 2,
  }).format(Math.abs(Number(value)));
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function date(zone: string, ...params: any[]): TZDate {
  const rest = Array.isArray(params[0]) ? params[0] : params;

  while (rest.length > 0 && rest[rest.length - 1] === undefined) {
    rest.pop();
  }

  if (rest.length === 0 || rest[0] === undefined) {
    return new TZDate(Date.now(), zone);
  }

  return Reflect.construct(TZDate, [...rest, zone]);
};

export function dateable(
  zone: string,
  options?: {
    date?: Date;
    iso?: {
      year: string;
      month: string;
      day: string;
    };
  },
): Dateable {
  const today = date(zone);

  const construct = options?.iso
    ? parseISO(`${options?.iso?.year}-${options?.iso?.month}-${options?.iso?.day}`)
    : options?.date || today;

  const year = getYear(construct);
  const month = getMonth(construct) + 1;
  const day = getDate(construct);

  const isNow = isToday(construct);
  const nowMonth = getMonth(today) + 1;
  const nowYear = getYear(today);

  return {
    date: construct,
    day: String(day),
    display: format(construct, DATE_DISPLAY_ABBREVIATED),
    isBeforeToday: isNow ? false : isBefore(construct, today),
    iso: `${pad(year)}-${pad(month)}-${pad(day)}`,
    isFirstOfMonth: isFirstDayOfMonth(construct),
    isInMonth: false,
    isThisMonth: isThisMonth(construct),
    isToday: isNow,
    isTodayOrLater: nowYear >= year ? nowMonth >= month : false,
    month: pad(month),
    today: {
      date: today,
      day: pad(getDate(today)),
      display: format(today, DATE_DISPLAY_ABBREVIATED),
      iso: format(today, DATE_ISO),
      month: pad(nowMonth),
      year: pad(nowYear),
    },
    weekdayFull: format(construct, 'iiii'),
    year: pad(year),
    zone,
  };
};

export function netWorth(holdings: Holding[]) {
  return holdings.reduce((accumulator: number, holding: Holding) => {
    if (holding.type === 'credit_card') {
      return accumulator;
    }

    return accumulator + Number(holding.balance);
  }, 0);
};

export function balancize(raw: string) {
  if (!!raw) {
    const cleaned = raw.replace(/[$,\s]/g, '');
    const number = parseFloat(cleaned);

    return number.toFixed(2);
  }

  return '';
};
