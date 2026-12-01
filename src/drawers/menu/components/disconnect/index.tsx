'use client';

import Ui from '@/ui';

import { useModel } from './model';

export default function Disconnect() {
  const { handleOnClick } = useModel();

  return (
    <Ui.Form.Warn onClick={handleOnClick} title="Disconnect">
      Remove financial connection(s)
    </Ui.Form.Warn>
  );
};
