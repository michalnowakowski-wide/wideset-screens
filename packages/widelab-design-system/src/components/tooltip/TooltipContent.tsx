import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import { TooltipContentProps } from './Tooltip.types';
import { tooltipArrowVariants, tooltipContentVariants } from './Tooltip.variants';
import { TooltipContext } from './TooltipContext';

export const TooltipContent = React.forwardRef<
  React.ComponentRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(({ className, sideOffset, children, side, ...props }, ref) => {
  const { variant, arrow } = React.useContext(TooltipContext);

  return (
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset ?? (arrow ? 7 : 3)}
      className={cn(tooltipContentVariants({ variant }), className)}
      side={side}
      {...props}
    >
      {children}
      {arrow && (
        <div className={cn(tooltipArrowVariants({ variant, side }))} data-testid="tooltip-arrow" />
      )}
    </TooltipPrimitive.Content>
  );
});

TooltipContent.displayName = 'Tooltip.Content';
