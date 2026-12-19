'use client';

import { RefreshCw } from 'lucide-react';

import Ui from '@/ui';

import { useModel } from './model';

export default function Investments() {
  const { handleOnClick } = useModel();

  return (
    <Ui.Components.Prompt.Container onClick={handleOnClick}>
      <Ui.Components.Prompt.Header isLink>
        <RefreshCw /> Investments
      </Ui.Components.Prompt.Header>
      <Ui.Components.Prompt.Body>
        Fetch latest market updates
      </Ui.Components.Prompt.Body>
    </Ui.Components.Prompt.Container>
  );
};
