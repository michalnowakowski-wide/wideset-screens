import * as React from 'react';
import { cn } from 'src/lib/utils';

import type { SidebarRootProps } from './Sidebar.types';
import { SidebarContext } from './SidebarContext';

const SidebarRoot = ({
  defaultCollapsed,
  collapsed,
  onCollapsedChange,
  className,
  children,
  ...props
}: SidebarRootProps) => {
  const [internalCollapsed, setInternalCollapsed] = React.useState(!!defaultCollapsed);
  const isControlled = typeof collapsed === 'boolean';
  const isCollapsed = isControlled ? !!collapsed : internalCollapsed;

  const toggle = React.useCallback(() => {
    const next = !isCollapsed;

    if (!isControlled) {
      setInternalCollapsed(next);
    }

    onCollapsedChange?.(next);
  }, [isControlled, onCollapsedChange, isCollapsed]);

  const contextValue = React.useMemo(() => ({ isCollapsed, toggle }), [isCollapsed, toggle]);

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        className={cn(
          'bg-static-foreground relative flex h-full flex-col px-5 py-7 transition-all',
          isCollapsed ? 'w-[3.25rem] items-center' : 'w-65',
          className,
        )}
        aria-expanded={!isCollapsed}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
};

SidebarRoot.displayName = 'Sidebar.Root';

export { SidebarRoot };
