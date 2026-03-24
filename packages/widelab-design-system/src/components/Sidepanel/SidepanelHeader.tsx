import * as React from 'react';
import { cn } from 'src/lib/utils';

const SidepanelHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('border-dynamic-secondary-default flex flex-col border-b p-12', className)}
      {...props}
    />
  ),
);
SidepanelHeader.displayName = 'Sidepanel.Header';

export { SidepanelHeader };
