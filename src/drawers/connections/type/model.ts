'use client';

import { startTransition, useActionState, useEffect, useState } from 'react';

import { put } from '@/actions/connections/put';
import { useConnectionsType, useStore } from '@/hooks';

export function useModel() {
  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onClose,
  } = useConnectionsType();

  const { connections } = useStore();

  const [response, action, isPending] = useActionState(put, null);

  const connection = connections.selectConnection();

  const [selection, setSelection] = useState('');

  useEffect(() => {
    if (connection) {
      setSelection(connection.type);
    }
  }, [connection]);

  useEffect(() => {
    if (response) {
      if (!response.isSuccess) {
        return;
      }

      connections.setConnection(response.connection);

      onClose();
    }
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, [response]);

  const handleOnCancel = () => {
    onClose();

    if (connection?.type === '') {
      setSelection('');
    }
  };

  const handleOnSave = () => {
    if (!connection) {
      return;
    }

    startTransition(async () => {
      await action({
        data: {
          ...connection,
          type: selection,
        },
        id: connection.id,
      });
    });
  };

  const handleOnSelect = (type: string) => {
    setSelection(type);
  };

  return {
    connection,
    handleOnCancel,
    handleOnSave,
    handleOnSelect,
    instance,
    isActive,
    isBase,
    isBlocked: !selection,
    isDecked,
    isPending,
    selection,
  };
};
