import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as Label from '@radix-ui/react-label';
import * as React from 'react';
import { IconCheck } from 'src/icons';
import { cn } from 'src/lib/utils';

import { CheckboxContext } from './Checkbox.context';
import { CheckboxProps, CheckboxWithVariants } from './Checkbox.types';
import {
  checkboxCheckedIndicatorVariants,
  checkboxIndeterminateIndicatorVariants,
  checkboxVariants,
} from './Checkbox.variants';
import { CheckboxDescription } from './CheckboxDescription';
import { CheckboxGroup } from './CheckboxGroup';
import { CheckboxLabel } from './CheckboxLabel';

const Checkbox = React.forwardRef<React.ComponentRef<typeof CheckboxPrimitive.Root>, CheckboxProps>(
  (
    {
      className,
      size = 'lg',
      variant = 'primary',
      id,
      label,
      description,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const fallbackId = React.useId();
    const checkboxId = id || fallbackId;

    const checkboxElement = (
      <CheckboxPrimitive.Root
        ref={ref}
        id={checkboxId}
        className={cn(checkboxVariants({ size, variant }), className)}
        disabled={disabled}
        {...props}
      >
        <CheckboxPrimitive.Indicator className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <IconCheck className={checkboxCheckedIndicatorVariants({ variant })} />
          <div className={checkboxIndeterminateIndicatorVariants({ size, variant })} />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );
    return (
      <CheckboxContext.Provider value={{ disabled, id: checkboxId }}>
        {label ? (
          <div className={cn('flex w-fit gap-7')}>
            {checkboxElement}
            <Label.Root
              htmlFor={checkboxId}
              className={cn(
                'typography-label-sm text-static-base flex flex-col gap-3',
                disabled ? 'text-static-subtle pointer-events-none' : 'cursor-pointer',
              )}
            >
              {label}
              {description && (
                <div className="text-static-subtle typography-body-sm">{description}</div>
              )}
            </Label.Root>
          </div>
        ) : children ? (
          <div className={cn('flex w-fit gap-7')}>
            {checkboxElement}
            <div className="flex flex-col gap-3">{children}</div>
          </div>
        ) : (
          checkboxElement
        )}
      </CheckboxContext.Provider>
    );
  },
) as CheckboxWithVariants;

Checkbox.displayName = 'Checkbox';
Checkbox.variants = checkboxVariants;
Checkbox.Group = CheckboxGroup;
Checkbox.Label = CheckboxLabel;
Checkbox.Description = CheckboxDescription;

export { Checkbox, CheckboxDescription, CheckboxLabel };
