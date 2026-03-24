import * as React from 'react';
import { cn } from 'src/lib/utils';

import { TooltipLabelProps } from './Tooltip.types';
import { tooltipLabelVariants } from './Tooltip.variants';
import { TooltipContext } from './TooltipContext';

export const TooltipLabel = React.forwardRef<HTMLSpanElement, TooltipLabelProps>(
  ({ className, ...props }, ref) => {
    const { variant } = React.useContext(TooltipContext);

    return (
      <span ref={ref} className={cn(tooltipLabelVariants({ variant }), className)} {...props} />
    );
  },
);

TooltipLabel.displayName = 'Tooltip.Label';
