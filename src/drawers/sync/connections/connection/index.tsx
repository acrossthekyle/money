'use client';

import { Link } from 'lucide-react';

import type { Connection as ConnectionType } from '@/types';
import Ui from '@/ui';

import { useModel } from './model';

type Props = {
  connection: ConnectionType;
};

export default function Connection({ connection }: Props) {
  const { handleOnClick } = useModel(connection);

  return (
    <Ui.Components.Prompt.Container onClick={handleOnClick}>
      <Ui.Components.Prompt.Header isLink>
        <Link /> {connection.name}
      </Ui.Components.Prompt.Header>
      <Ui.Components.Prompt.Body>
        Manage {connection.type || 'unknown'} connection
      </Ui.Components.Prompt.Body>
    </Ui.Components.Prompt.Container>
  );
};
