import { createContext, useContext } from 'react';

import { BadgeContextValue } from './Badge.types';

export const BadgeContext = createContext<BadgeContextValue>({} as BadgeContextValue);

export const useBadgeContext = () => {
  const context = useContext(BadgeContext);
  if (context === undefined) {
    throw new Error('useBadgeContext must be used within a Badge');
  }
  return context;
};
