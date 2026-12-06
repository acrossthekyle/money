import type { Metadata } from 'next';
import { Suspense } from 'react';

import { db } from '@/db';
import type { Holding } from '@/types';
import Ui from '@/ui';
import View from '@/views/forecast';

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  const { holdings } = await db.tables.holdings();

  const found = holdings.find((holding: Holding) => holding.id === id);

  return {
    title: `${found?.name} ⌁ Portfolio`,
  };
};

export default function Page() {
  return (
    <Suspense fallback={<Ui.Loaders.Spinner />}>
      <View />
    </Suspense>
  );
};
