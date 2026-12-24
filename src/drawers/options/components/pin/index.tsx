'use client';

import Ui from '@/ui';

import { useModel } from './model';

export default function Pin() {
  const { handleOnChange, isActive } = useModel();

  return (
    <Ui.Components.Switch isActive={isActive} onChange={handleOnChange}>
      Set as default
    </Ui.Components.Switch>
  );
};
