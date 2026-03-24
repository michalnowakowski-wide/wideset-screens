import * as ModalPrimitive from '@radix-ui/react-dialog';
import { cn } from 'src/lib/utils';

const ModalTitle = ({ className, ...props }: ModalPrimitive.DialogTitleProps) => (
  <ModalPrimitive.Title
    className={cn('text-static-text-strong typography-title-sm', className)}
    {...props}
  />
);
ModalTitle.displayName = 'Modal.Title';

export { ModalTitle };
