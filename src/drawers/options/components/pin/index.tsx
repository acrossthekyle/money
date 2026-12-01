'use client';

import Ui from '@/ui';

import { useModel } from './model';

export default function Pin() {
  const { handleOnChange, holding, isActive } = useModel();

  return (
    <Ui.Components.Switch isActive={isActive} onChange={handleOnChange}>
      Set as default {holding?.type === 'property' ? 'asset' : 'account'}
    </Ui.Components.Switch>
  );
};
