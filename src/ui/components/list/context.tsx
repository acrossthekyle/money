'use client';

import { createContext, useCallback, useState } from 'react';

type ContextType = {
  onToggle: () => void;
  isExpanded: boolean;
  isExpandable?: boolean;
};

type Props = {
  isExpandable?: boolean;
};

export const Context = createContext<ContextType | null>(null);

export default function Provider({
  children,
  isExpandable,
}: React.PropsWithChildren<Props>) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleOnToggle = useCallback(() => {
    setIsExpanded(previous => !previous);
  }, []);

  return (
    <Context
      value={{
        onToggle: handleOnToggle,
        isExpanded,
        isExpandable,
      }}
    >
      {children}
    </Context>
  );
}
