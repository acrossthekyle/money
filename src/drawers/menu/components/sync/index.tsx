'use client';

import Ui from '@/ui';

import { useModel } from './model';

export default function Sync() {
  const { handleOnClick } = useModel();

  return (
    <Ui.Form.Prompt onClick={handleOnClick} title="Sync">
      Update linked balances
    </Ui.Form.Prompt>
  );
};
