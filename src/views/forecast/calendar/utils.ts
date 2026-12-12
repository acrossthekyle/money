export function getTitleAndDescription(type: string) {
  if (type === 'financial') {
    return {
      title: 'Monthly Forecast',
      description: 'Select a date to view scheduled transactions',
    };
  }

  return {
    title: 'Upcoming Contributions',
    description: 'Select a date to view transactions',
  };
};
