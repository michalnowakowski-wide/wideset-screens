import * as SelectPrimitive from '@radix-ui/react-select';
import * as React from 'react';
import { IconArrowDown, IconCheck } from 'src/icons';
import { cn } from 'src/lib/utils';

import { TextInputProps, textInputVariants } from '../TextInput';

const SelectGroup = SelectPrimitive.Group;

const SelectValue = SelectPrimitive.Value;

const SelectTrigger = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
    hasError?: TextInputProps['hasError'];
    size?: TextInputProps['size'];
    preset?: TextInputProps['preset'];
  }
>(({ className, children, hasError, size, preset, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      textInputVariants({ size, hasError, disabled: props.disabled, preset }),
      'justify-between px-3',
      'data-placeholder:text-static-text-subtle',
      className,
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <IconArrowDown className="shrink-0" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;
export type SelectTriggerProps = React.ComponentProps<typeof SelectTrigger>;

const SelectScrollUpButton = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1', className)}
    {...props}
  >
    <IconArrowDown className="rotate-180" />
  </SelectPrimitive.ScrollUpButton>
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

const SelectScrollDownButton = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1', className)}
    {...props}
  >
    <IconArrowDown />
  </SelectPrimitive.ScrollDownButton>
));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;

const SelectContent = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = 'popper', ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        'max-h-80',
        'bg-static-background-base text-dynamic-background-secondary-default',
        'rounded-control-large',
        'shadow-static-interactive-elevation-medium',
        'outline-hidden',
        position === 'popper' &&
          cn(
            'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1',
            'w-full min-w-(--radix-select-trigger-width)',
          ),
        className,
      )}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn('p-1', position === 'popper' && 'h-radix-select-trigger-height')}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = SelectPrimitive.Content.displayName;

const SelectLabel = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn('text-static-text-subtle typography-caption-strong-md', className)}
    {...props}
  />
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

const SelectItemContainer = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      'rounded-control-medium bg-dynamic-background-secondary-opacity-empty-default',
      'text-dynamic-text-secondary-default',
      'px-2',
      'py-1',
      'flex items-center',

      'hover:bg-dynamic-background-secondary-opacity-empty-hover',
      'hover:text-dynamic-text-secondary-hover',

      'focus:bg-dynamic-background-secondary-opacity-empty-hover',
      'focus:text-dynamic-text-secondary-hover',

      'active:bg-dynamic-background-secondary-opacity-empty-pressed',
      'active:text-dynamic-text-secondary-pressed',

      'select-none focus:outline-hidden',

      'radix-disabled:select-none',
      'radix-disabled:bg-dynamic-background-secondary-opacity-empty-default',
      'radix-disabled:text-dynamic-text-secondary-disabled',
      className,
    )}
    {...props}
  >
    {children}
  </SelectPrimitive.Item>
));
SelectItemContainer.displayName = SelectPrimitive.Item.displayName;

const SelectItem = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ children, ...props }, ref) => (
  <SelectItemContainer ref={ref} {...props}>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    <SelectPrimitive.ItemIndicator>
      <IconCheck className="ml-auto h-5 w-5" />
    </SelectPrimitive.ItemIndicator>
  </SelectItemContainer>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

const SelectItemText = SelectPrimitive.ItemText;
const SelectItemIndicator = SelectPrimitive.ItemIndicator;

const SelectSeparator = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn('bg-static-border-subtle -mx-1 my-1 h-px', className)}
    {...props}
  />
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

const SelectRoot = SelectPrimitive.Root;
export type SelectRootProps = React.ComponentProps<typeof SelectRoot>;

const Select: typeof SelectPrimitive.Root & {
  Root: typeof SelectRoot;
  Content: typeof SelectContent;
  Group: typeof SelectGroup;
  Item: typeof SelectItem;
  Label: typeof SelectLabel;
  ScrollDownButton: typeof SelectScrollDownButton;
  ScrollUpButton: typeof SelectScrollUpButton;
  Separator: typeof SelectSeparator;
  Trigger: typeof SelectTrigger;
  Value: typeof SelectValue;
} = SelectPrimitive.Root as any; // eslint-disable-line

Select.Root = SelectRoot;
Select.Content = SelectContent;
Select.Group = SelectGroup;
Select.Item = SelectItem;
Select.Label = SelectLabel;
Select.ScrollDownButton = SelectScrollDownButton;
Select.ScrollUpButton = SelectScrollUpButton;
Select.Separator = SelectSeparator;
Select.Trigger = SelectTrigger;
Select.Value = SelectValue;

export {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectItemContainer,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectRoot,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
