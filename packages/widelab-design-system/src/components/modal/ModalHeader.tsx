import * as React from 'react';
import { cn } from 'src/lib/utils';

const ModalHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn('border-dynamic-secondary-default flex flex-col border-b p-12', className)}
    {...props}
  />
);
ModalHeader.displayName = 'Modal.Header';

export { ModalHeader };
