'use client';

import { SquareDashedPlus } from 'lucide-react';

import Ui from '@/ui';

import { useModel } from './model';

export default function Add() {
  const { handleOnClick } = useModel();

  return (
    <Ui.Components.Prompt.Container onClick={handleOnClick}>
      <Ui.Components.Prompt.Header isPositive>
        <SquareDashedPlus /> Connect
      </Ui.Components.Prompt.Header>
      <Ui.Components.Prompt.Body>
        Add connection
      </Ui.Components.Prompt.Body>
    </Ui.Components.Prompt.Container>
  );
};
