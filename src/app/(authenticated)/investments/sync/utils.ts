import { parse, isBefore, startOfMonth, addYears, compareAsc, format } from 'date-fns';

import { DATE_ISO } from '@/constants';
import type { InvestmentPayout } from '@/types';
import { currency, date } from '@/utils';

import type { AlphaVantageDividendEntry, Payout } from './types';

export function calculateAnnualYield(
  currentPrice: number,
  dividends?: AlphaVantageDividendEntry[],
): number | null {
  if (!dividends || dividends.length === 0 || currentPrice <= 0) {
    return null;
  }

  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

  const ttmTotal = dividends
    .filter((entry) => new Date(entry.ex_dividend_date) >= oneYearAgo)
    .reduce((sum, entry) => sum + parseFloat(entry.amount || '0'), 0);

  if (ttmTotal <= 0) {
    return null;
  }

  return Number(((ttmTotal / currentPrice) * 100).toFixed(2));
};

export function calculatePayouts(
  payouts: Payout[],
  quantity: string,
  zone: string,
) {
  const today = date(zone);
  const currentMonthStart = startOfMonth(today);

  const sorted: InvestmentPayout[] = payouts
    .map((payout: Payout) => {
      let parsed = parse(payout.month, 'MM', today);

      if (isBefore(parsed, currentMonthStart)) {
        parsed = addYears(parsed, 1);
      }

      return {
        ...payout,
        date: parsed,
      };
    })
    .sort((a, b) => compareAsc(a.date, b.date))
    .map(({ date, amount }) => ({
      amount: currency(amount),
      date: format(date, DATE_ISO),
      total: currency(Number(amount) * Number(quantity)).replace(',', ''),
    }));

  return sorted;
};

export function getFuturePayouts(dividends?: AlphaVantageDividendEntry[]) {
  if (!dividends || dividends.length === 0) {
    return [];
  }

  const sliced = dividends.slice(0, 24);

  const months = [
    ...new Set(
      sliced.map(
        (entry: AlphaVantageDividendEntry) => entry.ex_dividend_date.split('-')[1]
      )
    )
  ];

  const amounts: string[] = [];

  sliced.forEach((entry: AlphaVantageDividendEntry) => {
    if (amounts.length < 4) {
      const month = entry.ex_dividend_date.split('-')[1];

      if (months.includes(month)) {
        amounts.push(entry.amount);
      }
    }
  });

  const result: Payout[] = [];

  months.forEach((month, index) => {
    result.push({
      month,
      amount: currency(amounts[index]),
    });
  });

  return result;
};
