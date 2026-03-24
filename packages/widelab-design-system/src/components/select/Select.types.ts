import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import * as SelectPrimitive from '@radix-ui/react-select';
import type { VariantProps } from 'class-variance-authority';
import type { HTMLAttributes } from 'react';
import * as React from 'react';

import { ListItemProps } from '../list-item/ListItem.types';
import { selectContentVariants, selectTriggerVariants } from './Select.variants';

export type SelectRootProps = React.ComponentProps<typeof SelectPrimitive.Root>;

export type SelectTriggerProps = React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
  size?: VariantProps<typeof selectTriggerVariants>['size'];
  preset?: VariantProps<typeof selectTriggerVariants>['preset'];
  variant?: VariantProps<typeof selectTriggerVariants>['variant'];
  hideArrow?: boolean;
  id?: string;
  name?: string;
  usePrimitive?: boolean;
};

export type SelectContentProps = React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content> & {
  position?: VariantProps<typeof selectContentVariants>['position'];
  usePrimitive?: boolean;
  portalContainer?: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>['container'];
};

export type SelectOptionProps = React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & {
  variant?: ListItemProps['variant'];
  usePrimitive?: boolean;
};

export type SelectLabelProps = React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>;

export type SelectSeparatorProps = React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>;

export type SelectScrollUpButtonProps = React.ComponentPropsWithoutRef<
  typeof SelectPrimitive.ScrollUpButton
>;

export type SelectScrollDownButtonProps = React.ComponentPropsWithoutRef<
  typeof SelectPrimitive.ScrollDownButton
>;

export type SelectOption<T extends Record<string, unknown> = Record<string, unknown>> = {
  value: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>['value'];
  label: string;
  disabled?: boolean;
  prefix?: React.ReactNode;
  variant?: ListItemProps['variant'];
} & T;

export type SelectProps = {
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  hideArrow?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  id?: string;
  name?: string;
} & Pick<SelectTriggerProps, 'variant' | 'size' | 'preset'> &
  SelectRootProps &
  Omit<
    HTMLAttributes<HTMLButtonElement>,
    'onValueChange' | 'value' | 'defaultValue' | 'disabled' | 'onClear' | 'onChange' | 'name' | 'id'
  >;
