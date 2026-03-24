import { cn } from 'src/lib/utils';

import { StatusModalContentProps } from './StatusModal.types';

const StatusModalContent = ({ className, ...props }: StatusModalContentProps) => (
  <div
    className={cn('typography-body-md text-static-text-base mt-6 px-11', className)}
    {...props}
  />
);
StatusModalContent.displayName = 'StatusModal.Content';

export { StatusModalContent };
