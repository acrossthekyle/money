import type { Budget } from '@/types';

export function getTitleAndDescription(kind: string, budget?: Budget) {
  if (kind === 'financial') {
    if (budget) {
      return {
        title: `Manage ${budget.name} Transaction`,
        description: `${budget.schedule === 'once' ? 'One-time' : budget.schedule} ${budget.category} ${budget.schedule === 'once' ? '' : 'starting'}`.trim(),
      };
    }

    return {
      title: `Add Transaction`,
    };
  }

  if (budget) {
    return {
      title: `Manage ${budget.name} Contribution`,
      description: `${budget.schedule === 'once' ? 'One-time' : `${budget.schedule} starting`}`,
    };
  }

  return {
    title: `Add Contribution`,
  };
};
