'use client';

import { useContext } from 'react';

import Button from '../button';

import { Context } from './context';

export default function Toggle() {
  const context = useContext(Context);

  if (context === null) {
    throw new Error('list context not ready');
  }

  if (!context.isExpandable) {
    return null;
  }

  return (
    <Button
      isOutline
      onClick={context.onToggle}
      type="button"
    >
      View {context.isExpanded ? 'Less' : 'All'}
    </Button>
  );
};
