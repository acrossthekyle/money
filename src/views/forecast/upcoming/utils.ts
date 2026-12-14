import { MONTHS_FULL } from '@/constants';
import type { CalendarDay, Dateable } from '@/types';
import { getBudgetDisplayData } from '@/utils/budgets';

import type { Filtered } from './types';

export function getItems(days: CalendarDay[]) {
  const results: Filtered[] = [];

  days.filter(({ dateable }) => dateable.isInMonth).map((day) => {
    day.budgets.map(budget => {
      const { amount, isNegative } = getBudgetDisplayData(
        day.debits,
        budget,
      );

      results.push({
        amount: String(amount),
        category: budget.category,
        dateable: day.dateable,
        id: budget.id,
        isNegative,
        name: budget.name,
        schedule: budget.schedule
      });
    });

    if (day.return.amount !== null) {
      results.push({
        amount: String(day.return.amount),
        category: `Projected ${day.return.type}`,
        dateable: day.dateable,
        id: '',
        isNegative: day.return.amount < 0,
        name: day.return.label,
        schedule: 'monthly',
      });
    }
  });

  return results;
};

export function getTitleAndDescription(
  type: string,
  count: number,
  date: Dateable,
) {
  if (type === 'financial') {
    return {
      title: 'Transactions',
      cta: 'Add Transaction',
      description: `${count} remaining`,
      empty: `There are no remaining transactions in ${MONTHS_FULL[Number(date.month) - 1]}.`,
    };
  }

  return {
    title: 'Contributions',
    cta: 'Add Contribution',
    description: `${count} upcoming`,
    empty: `There are no scheduled contributions this month.`,
  };
};
