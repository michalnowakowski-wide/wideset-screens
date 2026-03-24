import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import { RadioGroupProps } from './Radio.types';

const RadioGroup = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive.Root>,
  RadioGroupProps
>(({ orientation = 'vertical', className, ...props }, ref) => (
  <RadioGroupPrimitive.Root
    ref={ref}
    orientation={orientation}
    className={cn('flex', orientation === 'vertical' ? 'flex-col gap-7' : 'gap-11', className)}
    {...props}
  />
));

RadioGroup.displayName = 'Radio.Group';

export { RadioGroup };
