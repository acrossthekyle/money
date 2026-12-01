'use client';

import Ui from '@/ui';

import { useModel } from './model';

export default function Connect() {
  const { handleOnClick } = useModel();

  return (
    <Ui.Form.Prompt onClick={handleOnClick} title="Connect">
      Establish financial connection(s)
    </Ui.Form.Prompt>
  );
};
