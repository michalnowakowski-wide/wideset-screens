import * as React from 'react';
import { cn } from 'src/lib/utils';

export const RadioDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, className, ...props }, ref) => (
  <div ref={ref} className={cn('text-static-subtle typography-body-sm', className)} {...props}>
    {children}
  </div>
));

RadioDescription.displayName = 'Radio.Description';
