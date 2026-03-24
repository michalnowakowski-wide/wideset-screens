import * as SelectPrimitive from '@radix-ui/react-select';
import * as React from 'react';

import { ListItem } from '../list-item/ListItem';
import type { SelectOptionProps } from './Select.types';

export const SelectOption = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Item>,
  SelectOptionProps
>(({ className, children, variant, usePrimitive = true, disabled, ...props }, ref) => {
  if (!usePrimitive) {
    return (
      <ListItem variant={variant} disabled={disabled} className={className}>
        <div className="flex min-w-0 flex-1 flex-row items-center gap-5 overflow-hidden">
          {children}
        </div>
      </ListItem>
    );
  }

  return (
    <SelectPrimitive.Item ref={ref} className={className} disabled={disabled} {...props} asChild>
      <ListItem variant={variant}>
        <SelectPrimitive.ItemText asChild>
          <div className="flex min-w-0 flex-1 flex-row items-center gap-5 overflow-hidden">
            {children}
          </div>
        </SelectPrimitive.ItemText>
      </ListItem>
    </SelectPrimitive.Item>
  );
});

SelectOption.displayName = 'Select.Option';
