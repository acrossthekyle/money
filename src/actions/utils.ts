export function interestize(raw: string) {
  const isNegative = raw.includes('-');
  const cleaned = raw
    .replace(/,/g, '')
    .replace('% ', '')
    .replace('-', '').trim();

  if (cleaned === '') {
    return '';
  }

  const number = parseFloat(cleaned);

  return `${isNegative ? '-' : ''}${number.toFixed(2)}`;
};

export const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
