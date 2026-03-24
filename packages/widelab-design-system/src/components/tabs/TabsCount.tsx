import { Badge } from 'src/components/badge/Badge';
import { cn } from 'src/lib/utils';

import { TabsCountProps } from './Tabs.types';

const TabsCount = ({ children, className }: TabsCountProps) => (
  <Badge color="neutral" emphasis="low" size="sm" className={cn('ml-2', className)}>
    {children}
  </Badge>
);

TabsCount.displayName = 'Tabs.Count';

export { TabsCount };
