import * as RadixTabs from '@radix-ui/react-tabs';
import { cn } from 'src/lib/utils';

import { useTabsContext } from './Tabs.context';
import { TabsListProps } from './Tabs.types';
import { tabsListVariants } from './Tabs.variants';

const TabsList = ({ className, children, ...props }: TabsListProps) => {
  const { size, type, divider } = useTabsContext();

  return (
    <RadixTabs.List
      className={cn(
        tabsListVariants({ size, type }),
        { 'border-dynamic-subtle border-b': divider && type !== 'pill' },
        className,
      )}
      {...props}
    >
      {children}
    </RadixTabs.List>
  );
};

TabsList.displayName = 'Tabs.List';

export { TabsList };
