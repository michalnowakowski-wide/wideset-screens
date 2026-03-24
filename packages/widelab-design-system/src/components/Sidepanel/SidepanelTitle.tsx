import * as SidepanelPrimitive from '@radix-ui/react-dialog';
import * as React from 'react';
import { cn } from 'src/lib/utils';

const SidepanelTitle = React.forwardRef<
  React.ComponentRef<typeof SidepanelPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SidepanelPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SidepanelPrimitive.Title
    ref={ref}
    className={cn('text-static-text-strong typography-title-md', className)}
    {...props}
  />
));
SidepanelTitle.displayName = SidepanelPrimitive.Title.displayName;

export { SidepanelTitle };
