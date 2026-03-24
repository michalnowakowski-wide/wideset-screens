import * as Label from '@radix-ui/react-label';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import { useCheckboxContext } from './Checkbox.context';
import { CheckboxLabelProps } from './Checkbox.types';

export const CheckboxLabel = React.forwardRef<HTMLLabelElement, CheckboxLabelProps>(
  ({ children, htmlFor, className, ...props }, ref) => {
    const { disabled, id } = useCheckboxContext();

    return (
      <Label.Root
        ref={ref}
        htmlFor={htmlFor || id}
        className={cn(
          'typography-label-sm text-static-base cursor-pointer',
          disabled && 'text-static-subtle pointer-events-none',
          className,
        )}
        {...props}
      >
        {children}
      </Label.Root>
    );
  },
);

CheckboxLabel.displayName = 'Checkbox.Label';
