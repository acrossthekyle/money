'use client';

import { useRouter } from 'next/navigation';
import { startTransition, useActionState, useEffect, useState } from 'react';

import { put } from '@/actions/budgets/put';
import { useBudget, useStore, useToasts } from '@/hooks';
import { BudgetPutActionInputApplysTo } from '@/types';

import type { Data } from './types';
import { useDelete } from './useDelete';

const DEFAULT_DATA = {
  amount: '',
  category: '',
  end: '',
  name: '',
  parent: '',
  schedule: '',
  start: '',
  transferee: '',
  type: '',
};

export function useModel() {
  const router = useRouter();

  const { onDelete } = useDelete();
  const { date, budgets, forecasts, holdings } = useStore();
  const { instance, isActive, isBase, isDecked, onBackdrop, onCancel, onClose } = useBudget();
  const { onToast } = useToasts();

  const [hasChanged, setHasChanged] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(DEFAULT_DATA);

  const budget = budgets.selectBudget();
  const dateable = date.select();
  const holding = holdings.selectId();

  const [response, action] = useActionState(put, null);

  const steps = [
    budget && 'outline',
    'amount',
    'name',
    'transferee',
    'start',
    'schedule',
    'end',
    'category',
    (budget && budget?.schedule !== 'once') && 'update',
    'submit',
  ].filter(Boolean).filter((step): step is string => typeof step === 'string');

  useEffect(() => {
    if (response) {
      if (!response.isSuccess) {
        onToast({
          title: 'Oops',
          body: `Something went wrong when trying to ${budget ? 'update' : 'create'} ${data.name}. Please try again.`,
        });

        return;
      }

      budgets.setBudgets(response.budgets);
      budgets.setId('');

      forecasts.setForecast();

      onToast({
        title: budget ? 'Updated' : 'Created',
        body: budget ? `${data.name} transaction successfully updated` : `Added ${data.name} to transactions`,
      });

      onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps, @eslint-react/exhaustive-deps
  }, [response]);

  useEffect(() => {
    if (isActive) {
      setStep(0);
      setIsEditing(false);
      setHasChanged(false);
      setData({
        ...DEFAULT_DATA,
        ...(budget || {}),
        start: budget?.start || (dateable === null ? '' : dateable.iso),
      });
    }
  }, [budget, dateable, isActive]);

  const handleOnNext = (key: string, value: string, isIncome?: boolean) => {
    setHasChanged(true);

    setData({
      ...data,
      [key]: value,
      type: key === 'amount' ? (isIncome ? 'credit' : 'debit') : data.type,
    });

    if (isEditing) {
      if (!budget) {
        setStep(steps.length - 1);
      } else {
        setStep(0);
      }
    } else {
      setStep(previous => previous + 1);
    }

    setIsEditing(false);
  };

  const handleOnSubmit = (choice?: BudgetPutActionInputApplysTo) => {
    startTransition(async () => {
      await action({
        applysTo: choice || BudgetPutActionInputApplysTo.None,
        data,
        holding,
        id: budget?.id || null,
        iso: dateable === null ? null : dateable.iso,
      });
    });
  };

  const handleOnCancel = () => {
    if (isEditing) {
      setStep(0);
      setIsEditing(false);
    } else if (step > 0) {
      if (steps[step] === 'update') {
        setStep(0);
      } else {
        setStep(previous => previous - 1);
      }
    } else {
      onClose();

      budgets.setId('');
    }
  };

  const handleOnContinue = () => {
    if (budget?.schedule === 'once') {
      handleOnSubmit();

      return;
    }

    setStep(steps.length - 2);
  };

  const handleOnEdit = (section: string) => {
    setIsEditing(true);

    setStep(steps.findIndex(item => item === section));
  };

  const handleOnManage = (id?: string) => {
    if (id) {
      onClose();

      router.push(`/${id}?ref=${budget?.id}`);
    }
  };

  return {
    budget,
    data,
    date: dateable,
    handleOnCancel,
    handleOnContinue,
    handleOnDelete: () => onDelete(budget?.id || undefined),
    handleOnEdit,
    handleOnManage,
    handleOnNext,
    handleOnSubmit,
    hasChanged,
    holding,
    holdings: holdings.select(),
    instance,
    isActive,
    isBase,
    isDecked,
    isEditing,
    onBackdrop,
    onCancel,
    onClose,
    step,
    steps,
  };
};
