'use client';

import { startTransition, useActionState, useEffect } from 'react';

import { erase } from '@/actions/investments/erase';
import { useConfirm, useInvestment, useStore, useToasts } from '@/hooks';

export function useModel() {
  const { onConfirm } = useConfirm();
  const { onClose } = useInvestment();
  const { investments } = useStore();
  const { onToast } = useToasts();

  const [response, action] = useActionState(erase, null);

  const investment = investments.selectInvestment();

  useEffect(() => {
    if (response) {
      if (!response.isSuccess) {
        onToast({
          title: 'Oops',
          body: `Something went wrong when deleting "${investment?.symbol}", please try again`,
        });

        return;
      }

      onToast({
        title: 'Deleted',
        body: `${investment?.symbol} removed`,
      });

      onClose();
    }
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, [response]);

  const handleOnClick = async () => {
    const result = await onConfirm({
      target: '#investment-drawer',
      text: `This action cannot be undone. This will permanently delete ${investment?.name}.`,
    });

    if (!result.isConfirmed) {
      return;
    }

    startTransition(async () => {
      await action({
        id: investment?.id || '',
      });
    });
  };

  return {
    handleOnClick,
  };
}
