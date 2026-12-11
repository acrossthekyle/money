'use client';

import Ui from '@/ui';

import Actions from './actions';
import Heading from './heading';
import { useModel } from './model';
import {
  Dividends,
  Outline,
  Symbol,
  Name,
  Quantity,
  Submit,
} from './steps';

export default function Drawer() {
  const {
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
    step,
    steps,
  } = useModel();

  return (
    <Ui.Drawer.Container
      id="investment-drawer"
      instance={instance}
      isActive={isActive}
      isBase={isBase}
      onBackdrop={onBackdrop}
      onCancel={onCancel}
    >
      <Ui.Drawer.Inner isModal>
        <Ui.Drawer.Content isActive={isActive} isDecked={isDecked} isModal>
          <Ui.Drawer.Header>
            <Heading
              investment={investment}
              step={step}
              total={steps.length - 1}
            />
          </Ui.Drawer.Header>
          <Outline
            data={data}
            hasChanged={hasChanged}
            isActive={steps[step] === 'outline'}
            onEdit={handleOnEdit}
            onSubmit={handleOnSubmit}
          >
            <Actions
              isEditing={isEditing}
              onCancel={handleOnCancel}
              step={step}
            />
          </Outline>
          <Symbol
            isActive={steps[step] === 'symbol'}
            isEditing={isEditing}
            onNext={handleOnNext}
            value={data.symbol}
          >
            <Actions
              isEditing={isEditing}
              onCancel={handleOnCancel}
              step={step}
            />
          </Symbol>
          <Name
            isActive={steps[step] === 'name'}
            isEditing={isEditing}
            onNext={handleOnNext}
            value={data.name}
          >
            <Actions
              isEditing={isEditing}
              onCancel={handleOnCancel}
              step={step}
            />
          </Name>
          <Quantity
            isActive={steps[step] === 'quantity'}
            isEditing={isEditing}
            onNext={handleOnNext}
            value={data.quantity}
          >
            <Actions
              isEditing={isEditing}
              onCancel={handleOnCancel}
              step={step}
            />
          </Quantity>
          <Dividends
            isActive={steps[step] === 'dividends'}
            isEditing={isEditing}
            onNext={handleOnNext}
            value={data.dividends}
          >
            <Actions
              isEditing={isEditing}
              onCancel={handleOnCancel}
              step={step}
            />
          </Dividends>
          <Submit
            data={data}
            isActive={steps[step] === 'submit'}
            isPending={isPending}
            onSubmit={handleOnSubmit}
          >
            <Actions
              isEditing={isEditing}
              onCancel={handleOnCancel}
              step={step}
            />
          </Submit>
        </Ui.Drawer.Content>
      </Ui.Drawer.Inner>
    </Ui.Drawer.Container>
  );
};
