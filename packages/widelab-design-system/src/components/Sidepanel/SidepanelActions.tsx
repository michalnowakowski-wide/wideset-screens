import * as React from 'react';
import { cn } from 'src/lib/utils';

const SidepanelActions = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('absolute top-12 right-12 flex items-center gap-5', className)}
      {...props}
    />
  ),
);
SidepanelActions.displayName = 'Sidepanel.Actions';

export { SidepanelActions };
