import React from 'react';

import { SidebarSectionProps } from './Sidebar.types';
import { useSidebarContext } from './SidebarContext';

const SidebarSection = ({
  collapsedContent,
  expandedContent,
  className,
  ...props
}: SidebarSectionProps) => {
  const { isCollapsed } = useSidebarContext();

  const content = isCollapsed ? collapsedContent : expandedContent;

  if (!content) return null;

  return className ? (
    <div className={className} {...props}>
      {content}
    </div>
  ) : (
    React.cloneElement(content as React.ReactElement, props)
  );
};

SidebarSection.displayName = 'Sidebar.Section';

export { SidebarSection };
