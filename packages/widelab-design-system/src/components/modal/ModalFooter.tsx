import { cn } from 'src/lib/utils';

import { ModalFooterProps } from './Modal.types';

const ModalFooter = ({ className, variant = 'default', ...props }: ModalFooterProps) => (
  <div
    className={cn(
      'border-dynamic-secondary-default bg-static-background flex border-t px-12',
      variant === 'default' ? 'justify-end gap-5 py-8' : 'justify-between py-6',
      className,
    )}
    {...props}
  />
);
ModalFooter.displayName = 'Modal.Footer';

export { ModalFooter };
