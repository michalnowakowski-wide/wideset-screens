import * as React from 'react';
import { cn } from 'src/lib/utils';

import { TooltipDescriptionProps } from './Tooltip.types';
import { tooltipDescriptionVariants } from './Tooltip.variants';
import { TooltipContext } from './TooltipContext';

export const TooltipDescription = React.forwardRef<HTMLParagraphElement, TooltipDescriptionProps>(
  ({ className, ...props }, ref) => {
    const { variant } = React.useContext(TooltipContext);

    return (
      <p ref={ref} className={cn(tooltipDescriptionVariants({ variant }), className)} {...props} />
    );
  },
);

TooltipDescription.displayName = 'Tooltip.Description';
