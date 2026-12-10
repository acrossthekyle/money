'use client';

import { Info } from 'lucide-react';

import Ui from '@/ui';

import { useModel } from './model';

export default function Delete() {
  const { handleOnClick } = useModel();

  return (
    <Ui.Components.Prompt.Container onClick={handleOnClick}>
      <Ui.Components.Prompt.Header isDestructive>
        <Info /> Danger Zone
      </Ui.Components.Prompt.Header>
      <Ui.Components.Prompt.Body>
        Delete from portfolio
      </Ui.Components.Prompt.Body>
    </Ui.Components.Prompt.Container>
  );
};
