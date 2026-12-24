import type { CalendarDay, Dateable } from '@/types';

import Days from './days';

type Props = {
  date: Dateable;
  days: CalendarDay[];
};

export default function Calendar({ date, days }: Props) {
  return (
    <Days date={date} days={days} />
  );
};
