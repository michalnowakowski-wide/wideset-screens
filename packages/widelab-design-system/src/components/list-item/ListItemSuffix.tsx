import { cn } from 'src/lib/utils';

import type { ListItemSuffixProps } from './ListItem.types';

export const ListItemSuffix = ({ children, className, ...props }: ListItemSuffixProps) => (
  <div className={cn('flex shrink-0 items-center gap-5', className)} {...props}>
    {children}
  </div>
);

ListItemSuffix.displayName = 'ListItem.Suffix';
