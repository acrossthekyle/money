'use client';

import { useEffect, useRef } from 'react';

import { useToasts } from '@/hooks';

export function useModel() {
  const { onDismiss, toasts } = useToasts();

  const container = useRef<HTMLDivElement>(null);

  const total = toasts.length;

  useEffect(() => {
    if (!container.current) {
      return;
    }

    const promoteToTop = () => {
      if (container.current) {
        if (container.current.matches(':popover-open')) {
          container.current.hidePopover();
        }

        container.current.showPopover();
      }
    };

    if (total > 0) {
      promoteToTop();

      const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          if (
            mutation.target instanceof HTMLDialogElement &&
            mutation.target.open
          ) {
            promoteToTop();

            break;
          }
        }
      });

      observer.observe(document.body, {
        subtree: true,
        attributes: true,
        attributeFilter: ['open'],
      });

      return () => observer.disconnect();
    } else if (container.current.matches(':popover-open')) {
      container.current.hidePopover();
    }
  }, [total]);

  return {
    container,
    handleOnClose: onDismiss,
    toasts,
    total,
  };
};
