export function getLabel(type: string) {
  if (type === 'credit_card') {
    return `What's the name of the Credit Card Account?`;
  }

  if (type === 'savings') {
    return `What's the name of the Savings Account?`;
  }

  if (type === 'checking') {
    return `What's the name of the Checking Account?`;
  }

  if (type === 'brokerage') {
    return `What's the name of the Taxable Brokerage Account?`;
  }

  if (type === 'roth') {
    return `What's the name of the Roth IRA Account?`;
  }

  if (type === 'traditional') {
    return `What's the name of the Traditional IRA Account?`;
  }

  if (type === '401k') {
    return `What's the name of the 401k Retirement Account?`;
  }

  if (type === 'hsa') {
    return `What's the name of the Health Savings Account?`;
  }

  if (type === 'residence') {
    return `What's the name/designation of the Residence?`;
  }

  if (type === 'vehicle') {
    return `What's the name of the Motor Vehicle?`;
  }

  if (type === 'rental') {
    return `What's the name of the Rental Property?`;
  }

  if (type === 'land') {
    return `What's the name/designation of the Land Asset?`;
  }

  return '';
};

export function getPlaceholder(type: string) {
  if (type === 'credit_card') {
    return 'Eg. Platinum Gold Express';
  }

  if (type === 'savings') {
    return 'Eg. 360 Performance';
  }

  if (type === 'checking') {
    return 'Eg. Premier Plus';
  }

  if (type === 'brokerage') {
    return 'Eg. My Fidelity Brokerage';
  }

  if (type === 'roth') {
    return 'Eg. My Roth IRA';
  }

  if (type === 'traditional') {
    return 'Eg. My Traditional IRA';
  }

  if (type === '401k') {
    return 'Eg. Fidelity Brokerage Link 401k';
  }

  if (type === 'hsa') {
    return 'Eg. Supplemental Health Savings Account';
  }

  if (type === 'residence') {
    return 'Eg. Primary Residence';
  }

  if (type === 'vehicle') {
    return 'Eg. Toyota Camry';
  }

  if (type === 'rental') {
    return 'Eg. 123 N. Sample Street';
  }

  if (type === 'land') {
    return 'Eg. Plot #123';
  }

  return '';
};

export function getDefault(type: string) {
  if (type === 'brokerage') {
    return 'Taxable Brokerage Account';
  }

  if (type === 'roth') {
    return 'Roth IRA';
  }

  if (type === 'traditional') {
    return 'Traditional IRA';
  }

  if (type === '401k') {
    return '401k';
  }

  if (type === 'hsa') {
    return 'Health Savings Account';
  }

  return '';
};
