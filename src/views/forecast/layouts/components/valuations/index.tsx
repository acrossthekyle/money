import type { Valuation } from '@/types';

import Chart from './chart';
import Table from './table';

type Props = {
  valuation: Valuation;
  zone: string;
};

export default function Valuations({ valuation, zone }: Props) {
  return (
    <>
      <Chart items={valuation.history} zone={zone} />
      <Table items={valuation.history} zone={zone} />
    </>
  );
};
