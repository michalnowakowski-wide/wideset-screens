import { createContext, useContext } from 'react';

import type { RadioContextType } from './Radio.types';

export const RadioContext = createContext<RadioContextType | undefined>(undefined);

export const useRadioContext = () => {
  const context = useContext(RadioContext);

  if (context === undefined) {
    throw new Error('useRadioContext must be used within a Radio');
  }

  return context;
};
