import { cn } from 'src/lib/utils';

import { useStatusModal } from './StatusModal.context';
import { StatusModalFooterProps } from './StatusModal.types';

const StatusModalFooter = ({ orientation, className, ...props }: StatusModalFooterProps) => {
  const { orientation: contextOrientation } = useStatusModal();
  const resolvedOrientation = orientation ?? contextOrientation;

  return (
    <div
      className={cn(
        'mt-11 flex gap-5 px-11',
        resolvedOrientation === 'horizontal'
          ? 'border-dynamic-secondary-default justify-end border-t py-9'
          : 'justify-center pt-3 pb-16',
        className,
      )}
      {...props}
    />
  );
};
StatusModalFooter.displayName = 'StatusModal.Footer';

export { StatusModalFooter };
