import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import type { DropdownMenuSeparatorProps } from './DropdownMenu.types';

export const DropdownMenuSeparator = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Separator>,
  DropdownMenuSeparatorProps
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn('bg-static-border-base -mx-3 my-4 h-px', className)}
    {...props}
  />
));

DropdownMenuSeparator.displayName = 'DropdownMenu.Separator';
