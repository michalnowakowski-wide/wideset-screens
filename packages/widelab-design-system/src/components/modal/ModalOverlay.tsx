import * as ModalPrimitive from '@radix-ui/react-dialog';
import { cn } from 'src/lib/utils';

const ModalOverlay = ({ className, ...props }: ModalPrimitive.DialogOverlayProps) => (
  <ModalPrimitive.Overlay
    className={cn(
      'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-40 bg-black/48 duration-300!',
      className,
    )}
    {...props}
  />
);
ModalOverlay.displayName = 'Modal.Overlay';

export { ModalOverlay };
