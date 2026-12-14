'use client';

import { Trash } from 'lucide-react';

import Ui from '@/ui';

import { useModel } from './model';

export default function Delete() {
  const { handleOnClick } = useModel();

  return (
    <Ui.Components.Prompt.Container onClick={handleOnClick}>
      <Ui.Components.Prompt.Header isDestructive>
        <Trash /> Delete
      </Ui.Components.Prompt.Header>
      <Ui.Components.Prompt.Body>
        Permanently remove from portfolio
      </Ui.Components.Prompt.Body>
    </Ui.Components.Prompt.Container>
  );
};
