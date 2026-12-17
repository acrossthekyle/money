'use client';

import { startTransition, useActionState, useEffect } from 'react';

import { erase } from '@/actions/connections/erase';
import { useConfirm, useStore, useConnectionsManage } from '@/hooks';

export function useModel() {
  const { onConfirm } = useConfirm();
  const { connections } = useStore();
  const { onClose } = useConnectionsManage();

  const [response, action, isPending] = useActionState(erase, null);

  useEffect(() => {
    if (response) {
      if (!response.isSuccess) {
        return;
      }

      connections.removeConnection();
      connections.setId('');

      onClose();
    }
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, [response]);

  const handleOnClick = async () => {
    const result = await onConfirm({
      confirmButtonText: 'Continue',
      target: '#sync-manage-drawer',
      text: 'The connection will be removed and you will have to re-add it. This action cannot be undone.',
    });

    if (!result.isConfirmed) {
      return;
    }

    startTransition(async () => {
      await action({
        id: connections.selectId(),
      });
    });
  };

  return {
    handleOnClick,
    isPending,
  };
}
