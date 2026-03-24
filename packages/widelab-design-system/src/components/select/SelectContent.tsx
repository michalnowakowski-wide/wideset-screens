import * as SelectPrimitive from '@radix-ui/react-select';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import { DropdownMenu } from '../dropdown/DropdownMenu';
import type { SelectContentProps } from './Select.types';
import { selectContentVariants } from './Select.variants';

export const SelectContent = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Content>,
  SelectContentProps
>(
  (
    { className, children, position = 'popper', usePrimitive = true, portalContainer, ...props },
    ref,
  ) => {
    if (!usePrimitive) {
      return (
        <DropdownMenu.Content
          ref={ref as React.Ref<React.ComponentRef<typeof DropdownMenu.Content>>}
          portalContainer={portalContainer}
          className={cn(
            'w-radix-dropdown-menu-trigger flex max-h-72 flex-col gap-1 overflow-auto p-2',
            className,
          )}
          {...props}
        >
          {children}
        </DropdownMenu.Content>
      );
    }

    return (
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          ref={ref}
          className={cn(
            selectContentVariants({ position }),
            'max-h-[var(--radix-select-content-available-height)]',
            className,
          )}
          position={position}
          {...props}
        >
          <div className="max-h-72 overflow-y-auto p-3">{children}</div>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    );
  },
);

SelectContent.displayName = 'Select.Content';
