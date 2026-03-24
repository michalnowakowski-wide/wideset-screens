import * as ModalPrimitive from '@radix-ui/react-dialog';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import { ModalContainerProps } from './Modal.types';
import { modalContainerVariants } from './Modal.variants';
import { ModalOverlay } from './ModalOverlay';

const ModalContainer = React.forwardRef<
  React.ComponentRef<typeof ModalPrimitive.Content>,
  ModalContainerProps
>(
  (
    {
      size,
      className,
      children,
      'aria-describedby': ariaDescribedBy,
      restrictMaxHeight = true,
      persistent = false,
      autoFocusOnOpen = true,
      ...props
    },
    ref,
  ) => (
    <ModalPrimitive.Portal>
      <ModalOverlay />
      <ModalPrimitive.Content
        ref={ref}
        aria-describedby={ariaDescribedBy ?? undefined}
        className={cn(
          modalContainerVariants({ size }),
          restrictMaxHeight && 'max-h-full',
          className,
        )}
        onOpenAutoFocus={autoFocusOnOpen ? (event) => event.preventDefault() : undefined}
        onPointerDownOutside={(event) => (persistent ? event.preventDefault() : undefined)}
        onEscapeKeyDown={(event) => (persistent ? event.preventDefault() : undefined)}
        {...props}
      >
        {children}
      </ModalPrimitive.Content>
    </ModalPrimitive.Portal>
  ),
);
ModalContainer.displayName = 'Modal.Container';

export { ModalContainer };
