'use client';

import { Astroid } from 'lucide-react';

import Ui from '@/ui';

import { useModel } from './model';

export default function Connect() {
  const { handleOnClick } = useModel();

  return (
    <Ui.Components.Prompt.Container onClick={handleOnClick}>
      <Ui.Components.Prompt.Header isPlain>
        <Astroid /> Connections
      </Ui.Components.Prompt.Header>
      <Ui.Components.Prompt.Body>
        Manage financial connections
      </Ui.Components.Prompt.Body>
    </Ui.Components.Prompt.Container>
  );
};
