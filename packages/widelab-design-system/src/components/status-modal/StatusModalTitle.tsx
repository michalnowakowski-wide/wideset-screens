import * as ModalPrimitive from '@radix-ui/react-dialog';
import { cn } from 'src/lib/utils';

import { useStatusModal } from './StatusModal.context';
import { StatusModalTitleProps } from './StatusModal.types';
import { StatusModalIcon } from './StatusModalIcon';

const StatusModalTitle = ({ status, orientation, className, ...props }: StatusModalTitleProps) => {
  const { status: contextStatus, orientation: contextOrientation } = useStatusModal();
  const resolvedStatus = status ?? contextStatus;
  const resolvedOrientation = orientation ?? contextOrientation;

  return (
    <div
      className={cn(
        'flex flex-col gap-7 px-11',
        resolvedOrientation === 'horizontal' ? 'mt-11' : 'mt-16',
      )}
    >
      {resolvedStatus !== 'neutral' && (
        <StatusModalIcon status={resolvedStatus} orientation={resolvedOrientation} />
      )}
      <ModalPrimitive.Title
        className={cn('typography-title-md text-static-text-strong', className)}
        {...props}
      />
    </div>
  );
};
StatusModalTitle.displayName = 'StatusModal.Title';

export { StatusModalTitle };
