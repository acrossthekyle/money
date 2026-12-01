'use client';

import { startTransition, useActionState } from 'react';

import { reset } from '@/actions/sync/reset';
import { useConfirm, useMenu, useStore, useToasts } from '@/hooks';

export function useModel() {
  const { onConfirm } = useConfirm();
  const { onClose } = useMenu();
  const { sync } = useStore();
  const { onToast } = useToasts();

  const [, action] = useActionState(reset, null);

  const handleOnClick = async () => {
    const result = await onConfirm({
      confirmButtonText: 'Continue',
      target: '#menu-drawer',
      text: 'The sync connection will be reset and you will have to re-authorize. This action cannot be undone.',
    });

    if (!result.isConfirmed) {
      return;
    }

    startTransition(async () => {
      await action();

      sync.setCanSync(false);

      onToast({
        title: 'Success',
        body: 'Financial connection(s) removed',
      });

      onClose();
    });
  };

  return {
    handleOnClick,
  };
}
