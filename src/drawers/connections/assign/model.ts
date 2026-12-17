'use client';

import { startTransition, useActionState, useEffect, useState } from 'react';

import { put } from '@/actions/connections/put';
import { useConnectionsAssign, useStore } from '@/hooks';

export function useModel() {
  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onClose,
  } = useConnectionsAssign();

  const {
    holdings,
    connections,
  } = useStore();

  const [response, action, isPending] = useActionState(put, null);

  const connected = connections.selectConnected();
  const connection = connections.selectConnection();

  const [selections, setSelections] = useState(connection?.holdings || []);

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

    setSelections([]);
  };

  const handleOnSave = () => {
    if (!connection) {
      return;
    }

    startTransition(async () => {
      await action({
        data: {
          ...connection,
          holdings: selections,
        },
        id: connection.id,
      });
    });
  };

  const handleOnSelect = (id: string) => {
    setSelections((previous: string[]) => {
      if (!previous.includes(id)) {
        return [...previous, id];
      }

      return previous.filter((item: string) => item !== id);
    });
  };

  return {
    connected,
    connection,
    handleOnCancel,
    handleOnSave,
    handleOnSelect,
    holdings: holdings.selectHoldings(),
    instance,
    isActive,
    isBase,
    isBlocked: selections.length === 0,
    isDecked,
    isPending,
    onClose,
    selections,
  };
};
