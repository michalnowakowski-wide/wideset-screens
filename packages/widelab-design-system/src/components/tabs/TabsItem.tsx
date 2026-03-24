import * as RadixTabs from '@radix-ui/react-tabs';
import { cn } from 'src/lib/utils';

import { useTabsContext } from './Tabs.context';
import { TabsItemProps } from './Tabs.types';
import { tabsItemVariants } from './Tabs.variants';

const TabsItem = ({ className, children, disabled: propDisabled, ...props }: TabsItemProps) => {
  const { type, size, disabled: contextDisabled } = useTabsContext();
  const disabled = propDisabled || contextDisabled;

  return (
    <RadixTabs.Trigger
      className={cn(tabsItemVariants({ type, size }), className)}
      disabled={disabled}
      {...props}
    >
      {children}
    </RadixTabs.Trigger>
  );
};

TabsItem.displayName = 'Tabs.Item';

export { TabsItem };
