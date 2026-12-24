'use client';

import type { Investment } from '@/types';
import Ui from '@/ui';

import { useModel } from './model';
import Table from './table';

type Props = {
  investments: Investment[];
};

export default function Investments({ investments }: Props) {
  const { handleOnAdd, handleOnEdit } = useModel();

  return (
    <>
      <Table items={investments} onClick={handleOnEdit} />
      {investments.length < 15 && (
        <Ui.Components.Button isOutline onClick={handleOnAdd}>
          Add Investment
        </Ui.Components.Button>
      )}
    </>
  );
};
