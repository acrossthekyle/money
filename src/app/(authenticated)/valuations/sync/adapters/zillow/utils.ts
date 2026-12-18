import { format, fromUnixTime } from 'date-fns';

import { DATE_ISO } from '@/constants';
import type { ValuationArchive } from '@/types';
import { currency } from '@/utils';

import type { ZillowEstimatePoint } from './types';

export function mapRawToReadable(points: ZillowEstimatePoint[]): ValuationArchive[] {
  const result: ValuationArchive[] = [];

  points.forEach((point: ZillowEstimatePoint, index: number) => {
    if (index % 7 === 0) {
      result.push({
        date: format(fromUnixTime(point.x/1000), DATE_ISO),
        amount: currency(point.y).replace(',', ''),
      });
    }
  });

  return result;
};
