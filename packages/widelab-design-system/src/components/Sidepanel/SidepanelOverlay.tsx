import * as SidepanelPrimitive from '@radix-ui/react-dialog';
import * as React from 'react';
import { cn } from 'src/lib/utils';

const SidepanelOverlay = React.forwardRef<
  React.ComponentRef<typeof SidepanelPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SidepanelPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SidepanelPrimitive.Overlay
    className={cn(
      'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-40 bg-black/48 duration-300!',
      className,
    )}
    {...props}
    ref={ref}
  />
));
SidepanelOverlay.displayName = SidepanelPrimitive.Overlay.displayName;

export { SidepanelOverlay };
