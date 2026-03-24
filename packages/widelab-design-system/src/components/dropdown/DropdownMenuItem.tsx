import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import { ListItem } from '../list-item/ListItem';
import type { DropdownMenuItemProps } from './DropdownMenu.types';

export const DropdownMenuItem = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Item>,
  DropdownMenuItemProps
>(({ className, children, onSelect, variant, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn('outline-hidden', className)}
    {...props}
    asChild
    onSelect={onSelect}
  >
    <ListItem variant={variant}>{children}</ListItem>
  </DropdownMenuPrimitive.Item>
));

DropdownMenuItem.displayName = 'DropdownMenu.Item';
