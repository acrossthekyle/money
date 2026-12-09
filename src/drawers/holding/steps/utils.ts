export function getInterestName(type: string) {
  if (type === 'savings' || type === 'checking') {
    return 'Interest rate';
  }

  if (type === 'residence' || type === 'rental' || type === 'land') {
    return `Appreciation rate`;
  }

  if (type === 'vehicle') {
    return `Depreciation rate`;
  }

  return '';
};
