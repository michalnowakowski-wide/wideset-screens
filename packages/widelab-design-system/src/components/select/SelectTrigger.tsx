import * as SelectPrimitive from '@radix-ui/react-select';
import * as React from 'react';
import { IconArrowDown } from 'src/icons';
import { cn } from 'src/lib/utils';

import type { SelectTriggerProps } from './Select.types';
import { selectTriggerIconVariants, selectTriggerVariants } from './Select.variants';

export const SelectTrigger = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Trigger>,
  SelectTriggerProps
>(
  (
    {
      className,
      children,
      size,
      preset,
      variant = 'primary',
      hideArrow,
      usePrimitive = true,
      ...props
    },
    ref,
  ) => {
    const icon = (
      <IconArrowDown
        className={cn(selectTriggerIconVariants({ size }))}
        data-disabled={props.disabled}
      />
    );

    if (!usePrimitive) {
      return (
        <button
          ref={ref}
          className={cn(selectTriggerVariants({ size, preset, variant }), className)}
          data-disabled={props.disabled}
          {...props}
        >
          {children}
          {!hideArrow && icon}
        </button>
      );
    }

    return (
      <SelectPrimitive.Trigger
        ref={ref}
        className={cn(selectTriggerVariants({ size, preset, variant }), className)}
        data-disabled={props.disabled}
        data-danger={variant === 'danger'}
        {...props}
      >
        {children}
        {!hideArrow && <SelectPrimitive.Icon asChild>{icon}</SelectPrimitive.Icon>}
      </SelectPrimitive.Trigger>
    );
  },
);

SelectTrigger.displayName = 'Select.Trigger';
