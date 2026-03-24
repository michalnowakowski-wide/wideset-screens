import * as PopoverPrimitive from '@radix-ui/react-popover';
import * as React from 'react';
import { cn } from 'src/lib/utils';

export const popoverContentClassNames = cn(
  'bg-static-background-base text-dynamic-background-secondary-default',
  'p-2',
  'rounded-control-large',
  'shadow-static-interactive-elevation-medium',
  'outline-hidden',
  'data-[state=open]:animate-in',
  'data-[state=open]:fade-in-0',
  'data-[state=open]:zoom-in-95',
  'data-[state=closed]:animate-out',
  'data-[state=closed]:fade-out-0',
  'data-[state=closed]:zoom-out-95',
  'data-[side=bottom]:slide-in-from-top-2',
  'data-[side=left]:slide-in-from-right-2',
  'data-[side=right]:slide-in-from-left-2',
  'data-[side=top]:slide-in-from-bottom-2',
);

const PopoverTrigger = PopoverPrimitive.Trigger;

const PopoverContent = React.forwardRef<
  React.ComponentRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = 'center', sideOffset = 4, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(popoverContentClassNames, className)}
      {...props}
    />
  </PopoverPrimitive.Portal>
));
PopoverContent.displayName = PopoverPrimitive.Content.displayName;

const PopoverClose = PopoverPrimitive.PopoverClose;

const Popover: typeof PopoverPrimitive.Root & {
  Content: typeof PopoverContent;
  Trigger: typeof PopoverTrigger;
  Close: typeof PopoverClose;
} = PopoverPrimitive.Root as any; // eslint-disable-line

Popover.Content = PopoverContent;
Popover.Trigger = PopoverTrigger;
Popover.Close = PopoverClose;

export { Popover };
