export function getLabel(type: string) {
  if (type === 'savings') {
    return `What's the interest rate for the Savings Account?`;
  }

  if (type === 'checking') {
    return `What's the interest rate for the Checking Account?`;
  }

  if (type === 'residence') {
    return `What's the appreciation rate for the Residence?`;
  }

  if (type === 'vehicle') {
    return `What's the depreciation rate for the Motor Vehicle?`;
  }

  if (type === 'rental') {
    return `What's the appreciation rate for the Rental Property?`;
  }

  if (type === 'land') {
    return `What's the appreciation rate for the Land Asset?`;
  }

  return '';
};
