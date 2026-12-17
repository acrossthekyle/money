'use client';

import { Info } from 'lucide-react';

import Ui from '@/ui';

import { useModel } from './model';

export default function Disconnect() {
  const { handleOnClick, isPending } = useModel();

  return (
    <Ui.Components.Prompt.Container
      isDisabled={isPending}
      onClick={handleOnClick}
    >
      <Ui.Components.Prompt.Header isDestructive>
        <Info /> Delete
      </Ui.Components.Prompt.Header>
      <Ui.Components.Prompt.Body>
        Permanently remove connection
      </Ui.Components.Prompt.Body>
    </Ui.Components.Prompt.Container>
  );
};
