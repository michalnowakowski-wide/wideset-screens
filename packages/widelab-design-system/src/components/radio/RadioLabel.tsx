import * as Label from '@radix-ui/react-label';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import { useRadioContext } from './Radio.context';
import { RadioLabelProps } from './Radio.types';

export const RadioLabel = React.forwardRef<HTMLLabelElement, RadioLabelProps>(
  ({ children, htmlFor, className, ...props }, ref) => {
    const { disabled, id } = useRadioContext();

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

RadioLabel.displayName = 'Radio.Label';
