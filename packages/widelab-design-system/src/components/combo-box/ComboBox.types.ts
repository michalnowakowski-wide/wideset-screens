import React from 'react';

import { ListItem } from '../list-item/ListItem';
import { Popup } from '../popup/Popup';
import { SelectOption, SelectProps } from '../select/Select.types';
import { TextInputProps } from '../text-input/TextInput.types';

export type ComboBoxProps = SelectProps & {
  disallowCustomValue?: boolean;
  onChange?: (value: string) => void;
};

export type ComboBoxOption = SelectOption;

export type ComboBoxContentProps = Omit<React.ComponentPropsWithoutRef<'div'>, 'children'> & {
  children?: React.ReactNode | ((option: ComboBoxOption) => React.ReactNode);
};

export type ComboBoxHighlightedLabelProps = {
  label: string;
  search: string;
};

export type ComboBoxRootProps = React.ComponentProps<typeof Popup.Root> & {
  options?: ComboBoxOption[];
  value?: string;
  defaultValue?: string;
  clearable?: boolean;
  disallowCustomValue?: boolean;
  disabled?: boolean;
  onChange?: (value: string) => void;
  onClear?: () => void;
};

export type ComboBoxItemProps = React.ComponentPropsWithoutRef<'li'> & {
  value: string;
  isSelected?: boolean;
  isHighlighted?: boolean;
  disabled?: boolean;
  variant?: React.ComponentProps<typeof ListItem>['variant'];
};

export type ComboBoxTriggerProps = React.ComponentPropsWithoutRef<'div'> & {
  size?: TextInputProps['size'];
  variant?: ComboBoxProps['variant'];
  preset?: TextInputProps['preset'];
  disabled?: boolean;
  hasPrefix?: boolean;
  open?: boolean;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  inputValue?: string;
  displayedLabel?: string;
  placeholder?: string;
  hasClearButton?: boolean;
  onInputChange?: (value: string) => void;
  onInputKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  onInputBlur?: React.FocusEventHandler<HTMLInputElement>;
};

export type ComboBoxContextValue = Pick<ComboBoxRootProps, 'options' | 'disallowCustomValue'> &
  Pick<
    ComboBoxTriggerProps,
    | 'open'
    | 'inputRef'
    | 'displayedLabel'
    | 'inputValue'
    | 'hasClearButton'
    | 'onInputChange'
    | 'onInputKeyDown'
    | 'onInputBlur'
  > & {
    contentId: string;
    onOpenChange: (open: boolean) => void;
    currentValue: string;
    search: string;
    filteredOptions: ComboBoxOption[];
    highlightedIndex: number;
    onSelect: (option: ComboBoxOption) => void;
    onItemMouseEnter: (index: number) => void;
    onClear: (event: React.MouseEvent<HTMLButtonElement>) => void;
  };
