'use client';

import Ui from '@/ui';

import { useModel } from './model';

export default function Add() {
  const { handleOnClick } = useModel();

  return (
    <Ui.Components.Button isPrimary isSquared onClick={handleOnClick}>
      Add
    </Ui.Components.Button>
  );
};
