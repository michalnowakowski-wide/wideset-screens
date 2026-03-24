import * as ModalPrimitive from '@radix-ui/react-dialog';
import * as React from 'react';
import { IconClose } from 'src/icons';
import { cn } from 'src/lib/utils';

import { IconButton } from '../button/IconButton';
import { useStatusModal } from './StatusModal.context';
import { StatusModalContainerProps } from './StatusModal.types';
import { statusModalContainerVariants } from './StatusModal.variants';
import { StatusModalOverlay } from './StatusModalOverlay';

const StatusModalContainer = React.forwardRef<
  React.ComponentRef<typeof ModalPrimitive.Content>,
  StatusModalContainerProps
>(
  (
    {
      className,
      children,
      'aria-describedby': ariaDescribedBy,
      showCloseButton = true,
      persistent = false,
      autoFocusOnOpen = true,
      status,
      orientation,
      ...props
    },
    ref,
  ) => {
    const { status: contextStatus, orientation: contextOrientation } = useStatusModal();
    const resolvedStatus = status ?? contextStatus;
    const resolvedOrientation = orientation ?? contextOrientation;

    const handleOpenAutoFocus = (event: Event) => {
      if (autoFocusOnOpen) {
        event.preventDefault();
      }
    };

    const handleClose = (event: Event) => {
      if (persistent) {
        event.preventDefault();
      }
    };

    return (
      <ModalPrimitive.Portal>
        <StatusModalOverlay />
        <ModalPrimitive.Content
          ref={ref}
          aria-describedby={ariaDescribedBy ?? undefined}
          className={cn(
            statusModalContainerVariants({
              status: resolvedStatus,
              orientation: resolvedOrientation,
            }),
            className,
          )}
          onOpenAutoFocus={handleOpenAutoFocus}
          onPointerDownOutside={handleClose}
          onEscapeKeyDown={handleClose}
          {...props}
        >
          {children}

          {showCloseButton && (
            <ModalPrimitive.Close className="absolute top-11 right-11" asChild>
              <IconButton
                aria-label="Close status modal"
                icon={IconClose}
                preset="border"
                variant="secondary"
                size="sm"
                type="button"
                className="size-forms-sm p-0"
              />
            </ModalPrimitive.Close>
          )}
        </ModalPrimitive.Content>
      </ModalPrimitive.Portal>
    );
  },
);
StatusModalContainer.displayName = 'StatusModal.Container';

export { StatusModalContainer };
