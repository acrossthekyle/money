'use client';

import Ui from '@/ui';

import { useModel } from './model';

export default function Edit() {
  const { handleOnClick, holding } = useModel();

  if (!holding) {
    return null;
  }

  return (
    <div className="mb-2">
      <Ui.Components.Button isPrimary isSquared onClick={handleOnClick}>
        Edit {holding.kind === 'property' ? 'Asset' : 'Account'}
      </Ui.Components.Button>
    </div>
  );
};
