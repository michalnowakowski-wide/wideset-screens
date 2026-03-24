import * as React from 'react';
import { cn } from 'src/lib/utils';

import { SliderLabelProps } from './Slider.types';

export const SliderLabel = React.forwardRef<HTMLSpanElement, SliderLabelProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn('text-static-subtle typography-number-sm', className)}
        {...props}
      >
        {children}
      </span>
    );
  },
);

SliderLabel.displayName = 'Slider.Label';
