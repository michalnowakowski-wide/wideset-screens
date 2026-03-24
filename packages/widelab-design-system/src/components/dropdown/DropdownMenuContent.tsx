import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import type { DropdownMenuContentProps } from './DropdownMenu.types';

export const DropdownMenuContent = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Content>,
  DropdownMenuContentProps
>(
  (
    { className, sideOffset = 4, onCloseAutoFocus, onPointerDown, portalContainer, ...props },
    ref,
  ) => {
    // Prevent focus return to trigger after closing with mouse click, to not show the outline on the trigger
    const lastPointerTime = React.useRef(0);

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
      lastPointerTime.current = Date.now();
      onPointerDown?.(event);
    };

    const handleCloseAutoFocus = (event: Event) => {
      if (Date.now() - lastPointerTime.current < 300) {
        event.preventDefault();
      }

      onCloseAutoFocus?.(event);
    };

    const content = (
      <DropdownMenuPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        onCloseAutoFocus={handleCloseAutoFocus}
        onPointerDown={handlePointerDown}
        className={cn(
          'rounded-container-sm p-3 outline-hidden',
          'bg-static-overlay text-dynamic-secondary-default shadow-elevation-md',
          'data-[state=open]:animate-in',
          'data-[state=open]:fade-in-0',
          'data-[state=open]:zoom-in-95',
          'data-[state=closed]:animate-out',
          'data-[state=closed]:fade-out-0',
          'data-[state=closed]:zoom-out-95',
          'data-[side=bottom]:slide-in-from-top-2',
          'data-[side=left]:slide-in-from-right-2',
          'data-[side=right]:slide-in-from-left-2',
          'data-[side=top]:slide-in-from-bottom-2',
          className,
        )}
        {...props}
      />
    );

    return portalContainer ? (
      <DropdownMenuPrimitive.Portal container={portalContainer}>
        {content}
      </DropdownMenuPrimitive.Portal>
    ) : (
      content
    );
  },
);

DropdownMenuContent.displayName = 'DropdownMenu.Content';
