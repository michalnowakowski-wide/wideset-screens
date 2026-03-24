import * as ModalPrimitive from '@radix-ui/react-dialog';
import { cn } from 'src/lib/utils';

const ModalDescription = ({ className, ...props }: ModalPrimitive.DialogDescriptionProps) => (
  <ModalPrimitive.Description
    className={cn('text-static-text-subtle typography-body-md mt-5', className)}
    {...props}
  />
);
ModalDescription.displayName = 'Modal.Description';

export { ModalDescription };
