import { cn } from 'src/lib/utils';

import { TabsIconProps } from './Tabs.types';

const TabsIcon = ({ Icon, className, disabled, ...props }: TabsIconProps) => (
  <Icon
    className={cn('size-9', disabled ? 'text-static-subtle' : 'text-static-base', className)}
    {...props}
  />
);

TabsIcon.displayName = 'Tabs.Icon';

export { TabsIcon };
