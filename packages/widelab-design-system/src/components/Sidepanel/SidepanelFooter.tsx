import * as React from 'react';
import { cn } from 'src/lib/utils';

const SidepanelFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('border-dynamic-secondary-default flex gap-5 border-t p-12', className)}
      {...props}
    />
  ),
);
SidepanelFooter.displayName = 'Sidepanel.Footer';

export { SidepanelFooter };
