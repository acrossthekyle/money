import type { ValuationArchive } from '@/types';

import type { ZillowEstimateData } from './types';
import { mapRawToReadable } from './utils';

export async function get(id: string): Promise<ValuationArchive[]> {
  if (!id) {
    throw new Error;
  }

  const response = await fetch(
    `https://zillow.realtyapi.io/graph_charts?recent_first=True&which=zestimate_history&byzpid=${encodeURIComponent(id)}`,
    {
      method: 'GET',
      // @ts-expect-error - is ok
      headers: {
        'x-realtyapi-key': process.env.REALTY_API_IO_API_KEY,
      },
      next: {
        revalidate: 86400, // 24 hours
      },
    },
  );

  if (!response.ok) {
    throw new Error;
  }

  const result = await response.json();

  const raw = result.DataPoints.homeValueChartData.find((item: ZillowEstimateData) => {
    return item.name.toLowerCase() === 'this home';
  });

  if (!raw) {
    throw new Error;
  }

  return mapRawToReadable(raw.points);
};
