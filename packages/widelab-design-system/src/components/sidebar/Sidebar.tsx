import { SidebarRoot } from './SidebarRoot';
import { SidebarSection } from './SidebarSection';
import { SidebarTrigger } from './SidebarTrigger';

const Sidebar = SidebarRoot as typeof SidebarRoot & {
  Root: typeof SidebarRoot;
  Section: typeof SidebarSection;
  Trigger: typeof SidebarTrigger;
};

Sidebar.displayName = 'Sidebar';
Sidebar.Root = SidebarRoot;
Sidebar.Section = SidebarSection;
Sidebar.Trigger = SidebarTrigger;

export { Sidebar };
