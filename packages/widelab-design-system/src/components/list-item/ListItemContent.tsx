import { cn } from 'src/lib/utils';

import type { ListItemContentProps } from './ListItem.types';

export const ListItemContent = ({ children, className, ...props }: ListItemContentProps) => (
  <div className={cn('mr-auto flex flex-col truncate', className)} {...props}>
    {children}
  </div>
);

ListItemContent.displayName = 'ListItem.Content';
