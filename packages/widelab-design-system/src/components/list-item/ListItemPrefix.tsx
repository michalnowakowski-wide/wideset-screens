import { cn } from 'src/lib/utils';

import type { ListItemPrefixProps } from './ListItem.types';

export const ListItemPrefix = ({ children, className, ...props }: ListItemPrefixProps) => (
  <div className={cn('flex shrink-0 items-center gap-5', className)} {...props}>
    {children}
  </div>
);

ListItemPrefix.displayName = 'ListItem.Prefix';
