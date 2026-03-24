import { forwardRef } from 'react';
import { IconCheck } from 'src/icons';
import { cn } from 'src/lib/utils';

import { ListItemContext } from './ListItem.context';
import type { ListItemProps, ListItemWithSubComponents } from './ListItem.types';
import { listItemVariants } from './ListItem.variants';
import { ListItemContent } from './ListItemContent';
import { ListItemDescription } from './ListItemDescription';
import { ListItemLabel } from './ListItemLabel';
import { ListItemPrefix } from './ListItemPrefix';
import { ListItemSuffix } from './ListItemSuffix';

const ListItem = forwardRef<HTMLDivElement, ListItemProps>(
  ({ children, className, variant = 'primary', disabled, ...props }, ref) => (
    <ListItemContext.Provider value={{ variant, disabled }}>
      <div
        className={cn(listItemVariants({ variant }), className)}
        ref={ref}
        aria-disabled={disabled}
        {...props}
      >
        {children}
        {props['data-state'] === 'checked' && <IconCheck className="size-10 shrink-0" />}
      </div>
    </ListItemContext.Provider>
  ),
) as ListItemWithSubComponents;

ListItem.displayName = 'ListItem';

ListItem.Content = ListItemContent;
ListItem.Description = ListItemDescription;
ListItem.Label = ListItemLabel;
ListItem.Prefix = ListItemPrefix;
ListItem.Suffix = ListItemSuffix;

export { ListItem };
