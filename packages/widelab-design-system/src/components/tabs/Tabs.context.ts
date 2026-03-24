import { createContext, useContext } from 'react';

import { TabsContextValue } from './Tabs.types';

export const TabsContext = createContext<TabsContextValue>({} as TabsContextValue);

export const useTabsContext = () => {
  const context = useContext(TabsContext);

  if (context === undefined) {
    throw new Error('useTabsContext must be used within a Tabs');
  }

  return context;
};
