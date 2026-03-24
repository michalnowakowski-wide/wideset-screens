import * as PopoverPrimitive from '@radix-ui/react-popover';

import { PopupContainer } from './PopupContainer';
import { PopupContent } from './PopupContent';
import { PopupDescription } from './PopupDescription';
import { PopupFooter } from './PopupFooter';
import { PopupHeader } from './PopupHeader';
import { PopupTitle } from './PopupTitle';

const Popup = {
  Root: PopoverPrimitive.Root,
  Close: PopoverPrimitive.Close,
  Container: PopupContainer,
  Content: PopupContent,
  Description: PopupDescription,
  Footer: PopupFooter,
  Header: PopupHeader,
  Title: PopupTitle,
  Trigger: PopoverPrimitive.Trigger,
  Anchor: PopoverPrimitive.Anchor,
  Portal: PopoverPrimitive.Portal,
};

export { Popup };
