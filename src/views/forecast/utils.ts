import { round } from 'lodash';

export function getChange(current: number, next: number, decimals: number = 0) {
  if (current === 0) {
    if (next === 0) {
      return 0;
    }

    return next > 0 ? 999 : -100;
  }

  const change = ((next - current) / Math.abs(current)) * 100;
  const result = round(change, decimals);

  if (result > 999) {
    return `+999`;
  }

  if (result > 0) {
    return `+${result}`;
  }

  if (result < 0) {
    return `-${Math.abs(result)}`;
  }

  return '+0';
};
