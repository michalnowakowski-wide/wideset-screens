import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import type { VariantProps } from 'class-variance-authority';
import * as React from 'react';

import type { ListItemProps } from '../list-item/ListItem.types';
import { selectTriggerVariants } from '../select/Select.variants';

type MultiSelectSize = VariantProps<typeof selectTriggerVariants>['size'];
type MultiSelectPreset = VariantProps<typeof selectTriggerVariants>['preset'];
type MultiSelectVariant = VariantProps<typeof selectTriggerVariants>['variant'];

export type MultiSelectOption<T extends Record<string, unknown> = Record<string, unknown>> = {
  value: string;
  label: string;
  disabled?: boolean;
  prefix?: React.ReactNode;
  variant?: ListItemProps['variant'];
} & T;

type MultiSelectDropdownProps = Pick<
  React.ComponentProps<typeof DropdownMenuPrimitive.Root>,
  'onOpenChange' | 'open' | 'defaultOpen' | 'modal'
>;

export type MultiSelectProps = MultiSelectDropdownProps & {
  options?: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  disabled?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  maxVisibleTags?: number;
  multiValuesLabel?: string;
  portalContainer?: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>['container'];
  size?: MultiSelectSize;
  preset?: MultiSelectPreset;
  variant?: MultiSelectVariant;
  hideArrow?: boolean;
  placeholder?: string;
  id?: string;
  name?: string;
  className?: string;
  children?: never;
} & Omit<
    React.ComponentPropsWithoutRef<'button'>,
    'onChange' | 'value' | 'defaultValue' | 'disabled' | 'onClear' | 'name' | 'id'
  >;

export type MultiSelectValueProps = {
  hasValue: boolean;
  placeholder?: string;
  areTagsVisible: boolean;
  selectedOptions: {
    value: string;
    label: string;
  }[];
  size: MultiSelectProps['size'];
  hasClearButton?: boolean;
  multiValuesLabel?: string;
  onRemoveValue: (value: string) => void;
};

export type MultiSelectItemProps = {
  option: MultiSelectOption;
  isSelected: boolean;
  isDisabled: boolean;
  onSelect: () => void;
};
