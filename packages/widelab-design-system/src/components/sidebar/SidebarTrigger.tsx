import { Slot } from '@radix-ui/react-slot';
import * as React from 'react';
import { IconSidebarFold } from 'src/icons';
import { cn } from 'src/lib/utils';

import { IconButton } from '../button/IconButton';
import type { SidebarTriggerProps } from './Sidebar.types';
import { useSidebarContext } from './SidebarContext';

const SidebarTrigger = React.forwardRef<HTMLButtonElement, SidebarTriggerProps>(
  ({ children, asChild, className, onClick, 'aria-label': ariaLabelProp, ...restProps }, ref) => {
    const { toggle, isCollapsed } = useSidebarContext();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      toggle();
      onClick?.(e);
    };

    const ariaLabel = ariaLabelProp || (isCollapsed ? 'Expand sidebar' : 'Collapse sidebar');

    if (asChild) {
      return (
        <Slot
          aria-label={ariaLabel}
          {...restProps}
          ref={ref}
          onClick={handleClick}
          aria-expanded={!isCollapsed}
          className={cn(isCollapsed ? 'rotate-180' : 'ml-auto', className)}
        >
          {children}
        </Slot>
      );
    }

    return (
      <IconButton
        {...restProps}
        icon={IconSidebarFold}
        preset="ghost"
        size="md"
        iconClassName="text-static-subtle size-9"
        ref={ref}
        onClick={handleClick}
        aria-label={ariaLabel}
        aria-expanded={!isCollapsed}
        className={cn(isCollapsed ? 'rotate-180' : 'ml-auto', className)}
      >
        {children}
      </IconButton>
    );
  },
);

SidebarTrigger.displayName = 'Sidebar.Trigger';

export { SidebarTrigger };
