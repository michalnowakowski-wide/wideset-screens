import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';

import { DropdownMenuContent } from './DropdownMenuContent';
import { DropdownMenuItem } from './DropdownMenuItem';
import { DropdownMenuLabel } from './DropdownMenuLabel';
import { DropdownMenuSeparator } from './DropdownMenuSeparator';
import { DropdownMenuTrigger } from './DropdownMenuTrigger';

const DropdownMenu = DropdownMenuPrimitive.Root as typeof DropdownMenuPrimitive.Root & {
  Root: typeof DropdownMenuPrimitive.Root;
  Content: typeof DropdownMenuContent;
  Group: typeof DropdownMenuPrimitive.Group;
  Item: typeof DropdownMenuItem;
  Label: typeof DropdownMenuLabel;
  Portal: typeof DropdownMenuPrimitive.Portal;
  RadioGroup: typeof DropdownMenuPrimitive.RadioGroup;
  Separator: typeof DropdownMenuSeparator;
  Trigger: typeof DropdownMenuTrigger;
  CheckboxItem: typeof DropdownMenuPrimitive.CheckboxItem;
  ItemIndicator: typeof DropdownMenuPrimitive.ItemIndicator;
  Sub: typeof DropdownMenuPrimitive.Sub;
  SubTrigger: typeof DropdownMenuPrimitive.SubTrigger;
  SubContent: typeof DropdownMenuPrimitive.SubContent;
  RadioItem: typeof DropdownMenuPrimitive.RadioItem;
};

DropdownMenu.Root = DropdownMenuPrimitive.Root;
DropdownMenu.Content = DropdownMenuContent;
DropdownMenu.Group = DropdownMenuPrimitive.Group;
DropdownMenu.Item = DropdownMenuItem;
DropdownMenu.Label = DropdownMenuLabel;
DropdownMenu.Portal = DropdownMenuPrimitive.Portal;
DropdownMenu.RadioGroup = DropdownMenuPrimitive.RadioGroup;
DropdownMenu.Separator = DropdownMenuSeparator;
DropdownMenu.Trigger = DropdownMenuTrigger;
DropdownMenu.CheckboxItem = DropdownMenuPrimitive.CheckboxItem;
DropdownMenu.ItemIndicator = DropdownMenuPrimitive.ItemIndicator;
DropdownMenu.Sub = DropdownMenuPrimitive.Sub;
DropdownMenu.SubTrigger = DropdownMenuPrimitive.SubTrigger;
DropdownMenu.SubContent = DropdownMenuPrimitive.SubContent;
DropdownMenu.RadioItem = DropdownMenuPrimitive.RadioItem;

export { DropdownMenu };
