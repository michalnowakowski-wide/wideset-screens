import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import React from 'react';
import { IconCheck } from 'src/icons';
import { cn } from 'src/lib/utils';

import { ListItem, ListItemProps } from './ListItem';
import { popoverContentClassNames } from './Popover';

const DropdownTrigger = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Trigger
    ref={ref}
    className={cn('cursor-pointer outline-offset-2 outline-black', className)}
    {...props}
  />
));
DropdownTrigger.displayName = DropdownMenuPrimitive.Trigger.displayName;

const DropdownGroup = DropdownMenuPrimitive.Group;

const DropdownPortal = DropdownMenuPrimitive.Portal;

const DropdownRadioGroup = DropdownMenuPrimitive.RadioGroup;

const DropdownContent = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(popoverContentClassNames, className)}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
));
DropdownContent.displayName = DropdownMenuPrimitive.Content.displayName;
export type DropdownContentProps = React.ComponentProps<typeof DropdownContent>;

type DropdownItemProps = React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> &
  ListItemProps;
const DropdownItem = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Item>,
  DropdownItemProps
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn('outline-hidden', className)}
    {...props}
    asChild
  >
    <ListItem useCase="dropdownItem">{children}</ListItem>
  </DropdownMenuPrimitive.Item>
));
DropdownItem.displayName = DropdownMenuPrimitive.Item.displayName;

const DropdownCheckboxItem = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn('outline-hidden', className)}
    checked={checked}
    {...props}
    asChild
  >
    <ListItem useCase="dropdownItem">
      {children}
      <ListItem.Suffix>
        <DropdownMenuPrimitive.ItemIndicator>
          <IconCheck className="size-4" />
        </DropdownMenuPrimitive.ItemIndicator>
      </ListItem.Suffix>
    </ListItem>
  </DropdownMenuPrimitive.CheckboxItem>
));
DropdownCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;

const DropdownLabel = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn('px-2 py-1.5 text-sm font-semibold', inset && 'pl-8', className)}
    {...props}
  />
));
DropdownLabel.displayName = DropdownMenuPrimitive.Label.displayName;

const DropdownSeparator = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn('bg-static-border-base -mx-2 my-1.5 h-px', className)}
    {...props}
  />
));
DropdownSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;

const Dropdown: typeof DropdownMenuPrimitive.Root & {
  CheckboxItem: typeof DropdownCheckboxItem;
  Content: typeof DropdownContent;
  Group: typeof DropdownGroup;
  Item: typeof DropdownItem;
  Label: typeof DropdownLabel;
  Portal: typeof DropdownPortal;
  RadioGroup: typeof DropdownRadioGroup;
  Separator: typeof DropdownSeparator;
  Trigger: typeof DropdownTrigger;
} = DropdownMenuPrimitive.Root as any; // eslint-disable-line
export type DropdownProps = React.ComponentProps<typeof Dropdown>;

Dropdown.CheckboxItem = DropdownCheckboxItem;
Dropdown.Content = DropdownContent;
Dropdown.Group = DropdownGroup;
Dropdown.Item = DropdownItem;
Dropdown.Label = DropdownLabel;
Dropdown.Portal = DropdownPortal;
Dropdown.RadioGroup = DropdownRadioGroup;
Dropdown.Separator = DropdownSeparator;
Dropdown.Trigger = DropdownTrigger;

export { Dropdown };
