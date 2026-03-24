import * as PopoverPrimitive from '@radix-ui/react-popover';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import { PopupContainerProps } from './Popup.types';
import { popupContainerClassName } from './Popup.variants';

const PopupContainer = React.forwardRef<
  React.ComponentRef<typeof PopoverPrimitive.Content>,
  PopupContainerProps
>(
  (
    {
      className,
      children,
      align = 'start',
      sideOffset = 8,
      persistent = false,
      portalContainer,
      ...props
    },
    ref,
  ) => {
    const content = (
      <PopoverPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={cn(popupContainerClassName, className)}
        onPointerDownOutside={(event) => (persistent ? event.preventDefault() : undefined)}
        onEscapeKeyDown={(event) => (persistent ? event.preventDefault() : undefined)}
        {...props}
      >
        {children}
      </PopoverPrimitive.Content>
    );

    return portalContainer ? (
      <PopoverPrimitive.Portal container={portalContainer}>{content}</PopoverPrimitive.Portal>
    ) : (
      content
    );
  },
);
PopupContainer.displayName = 'Popup.Container';

export { PopupContainer };
