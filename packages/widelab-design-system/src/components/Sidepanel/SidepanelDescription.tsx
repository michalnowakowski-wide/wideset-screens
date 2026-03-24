import * as SidepanelPrimitive from '@radix-ui/react-dialog';
import * as React from 'react';
import { cn } from 'src/lib/utils';

const SidepanelDescription = React.forwardRef<
  React.ComponentRef<typeof SidepanelPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SidepanelPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SidepanelPrimitive.Description
    ref={ref}
    className={cn('text-static-text-subtle typography-body-lg mt-3', className)}
    {...props}
  />
));
SidepanelDescription.displayName = SidepanelPrimitive.Description.displayName;

export { SidepanelDescription };
