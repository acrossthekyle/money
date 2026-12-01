'use client';

import Ui from '@/ui';

import { useModel } from './model';

export default function Browse() {
  const { handleOnClick } = useModel();

  return (
    <Ui.Components.Button isPrimary isSquared onClick={handleOnClick}>
      View Accounts/Assets
    </Ui.Components.Button>
  );
};
