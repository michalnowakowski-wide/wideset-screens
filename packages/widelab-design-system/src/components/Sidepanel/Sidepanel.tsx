import * as SidepanelPrimitive from '@radix-ui/react-dialog';

import { SidepanelActions } from './SidepanelActions';
import { SidepanelContent } from './SidepanelContent';
import { SidepanelDescription } from './SidepanelDescription';
import { SidepanelFooter } from './SidepanelFooter';
import { SidepanelHeader } from './SidepanelHeader';
import { SidepanelPanel } from './SidepanelPanel';
import { SidepanelTitle } from './SidepanelTitle';

const Sidepanel = {
  Root: SidepanelPrimitive.Root,
  Close: SidepanelPrimitive.Close,
  Panel: SidepanelPanel,
  Description: SidepanelDescription,
  Footer: SidepanelFooter,
  Content: SidepanelContent,
  Header: SidepanelHeader,
  Title: SidepanelTitle,
  Actions: SidepanelActions,
  Trigger: SidepanelPrimitive.Trigger,
};

export { Sidepanel };
