'use client';

import { RefreshCw } from 'lucide-react';

import Ui from '@/ui';

import { useModel } from './model';

export default function Valuations() {
  const { handleOnClick } = useModel();

  return (
    <Ui.Components.Prompt.Container onClick={handleOnClick}>
      <Ui.Components.Prompt.Header isLink>
        <RefreshCw /> Property Valuations
      </Ui.Components.Prompt.Header>
      <Ui.Components.Prompt.Body>
        Refresh estimates
      </Ui.Components.Prompt.Body>
    </Ui.Components.Prompt.Container>
  );
};
