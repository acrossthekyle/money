export function getLabel(type: string) {
  if (type === 'credit_card') {
    return `What's the current balance on the Credit Card?`;
  }

  if (type === 'savings') {
    return `What's the current Savings Account balance?`;
  }

  if (type === 'checking') {
    return `How much is currently in the Checking Account?`;
  }

  if (type === 'residence') {
    return `What's the current market value of the Residence Property?`;
  }

  if (type === 'vehicle') {
    return `What's the estimated value of the Motor Vehicle?`;
  }

  if (type === 'rental') {
    return `What's the current value of the Rental Property?`;
  }

  if (type === 'land') {
    return `What's the estimated value of the Land Asset?`;
  }

  return '';
};
