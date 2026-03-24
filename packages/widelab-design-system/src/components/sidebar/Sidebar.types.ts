import * as React from 'react';

export type SidebarRootProps = React.HTMLAttributes<HTMLDivElement> & {
  defaultCollapsed?: boolean;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
};

export type SidebarSectionProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  expandedContent?: React.ReactNode;
  collapsedContent?: React.ReactNode;
};

export type SidebarTriggerProps = {
  asChild?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export type SidebarContextValue = {
  isCollapsed: boolean;
  toggle: () => void;
};
