'use client';

import { useRouter } from 'next/navigation';
import { startTransition, useActionState, useEffect, useState } from 'react';

import { put } from '@/actions/investments/put';
import { useInvestment, useStore, useToasts } from '@/hooks';

import type { Data } from './types';

const DEFAULT_DATA = {
  dividends: '',
  name: '',
  quantity: '',
  symbol: '',
};

export function useModel() {
  const router = useRouter();

  const {
    instance,
    isActive,
    isBase,
    isDecked,
    onBackdrop,
    onCancel,
    onClose,
  } = useInvestment();
  const {
    holdings,
    investments,
  } = useStore();
  const {
    onToast,
  } = useToasts();

  const [hasChanged, setHasChanged] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(DEFAULT_DATA);

  const investment = investments.selectInvestment();

  const [response, action, isPending] = useActionState(put, null);

  const steps = [
    investment && 'outline',
    'symbol',
    'name',
    'quantity',
    'dividends',
    'submit',
  ].filter(Boolean).filter((step): step is string => typeof step === 'string');

  useEffect(() => {
    if (response) {
      if (!response.isSuccess) {
        onToast({
          title: 'Oops',
          body: `Something went wrong when ${investment ? 'updating' : 'creating'} ${data.name}, please try again`,
        });

        return;
      }

      onToast({
        title: investment ? 'Updated' : 'Created',
        body: investment ? `${data.name} successfully updated` : `${data.name} investment added`,
      });

      onClose();

      investments.setInvestment(response.investment);
      investments.setIsSyncing(true);
      investments.sync();

      router.refresh();
    }
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, [response]);

  useEffect(() => {
    if (isActive) {
      setStep(0);
      setIsEditing(false);
      setHasChanged(false);
      setData({
        ...DEFAULT_DATA,
        ...(investment || {}),
      });
    }
  }, [investment, isActive]);

  const handleOnCancel = () => {
    if (isEditing) {
      setStep(0);
      setIsEditing(false);
    } else if (step > 0) {
      setStep(previous => previous - 1);
    } else {
      onClose();
    }
  };

  const handleOnNext = (key: string, value: string | boolean) => {
    setHasChanged(true);

    setData({
      ...data,
      [key]: value,
    });

    if (isEditing) {
      if (!investment) {
        setStep(steps.length - 1);
      } else {
        setStep(0);
      }
    } else {
      setStep(previous => previous + 1);
    }

    setIsEditing(false);
  };

  const handleOnSubmit = () => {
    startTransition(async () => {
      await action({
        data,
        id: investment?.id || null,
        parent: holdings.selectId(),
      });
    });
  };

  const handleOnEdit = (section: string) => {
    setIsEditing(true);

    setStep(steps.findIndex(item => item === section));
  };

  return {
    data,
    handleOnCancel,
    handleOnEdit,
    handleOnNext,
    handleOnSubmit,
    hasChanged,
    investment,
    instance,
    isActive,
    isBase,
    isDecked,
    isEditing,
    isPending,
    onBackdrop,
    onCancel,
    onClose,
    step,
    steps,
  };
};
