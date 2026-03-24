import * as SelectPrimitive from '@radix-ui/react-select';
import React from 'react';
import { IconCheck } from 'src/icons';

import { ListItem } from '../ListItem';
import {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectItemContainer,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectRoot,
  SelectRootProps,
  SelectSeparator,
  SelectTrigger,
  SelectTriggerProps,
  SelectValue,
} from './SelectSubcomponents';

export type SelectProps<T extends Record<string, unknown>> = {
  options: ({
    value: React.ComponentPropsWithoutRef<typeof SelectItem>['value'];
    label: string;
    disabled?: boolean;
  } & T)[];
  placeholder?: string;
  className?: string;
  Item?: React.ComponentType<T>;
  Trigger?: React.ComponentType<Pick<SelectTriggerProps, 'hasError' | 'size' | 'preset'>>;
} & Pick<SelectTriggerProps, 'hasError' | 'size' | 'preset'> &
  SelectRootProps;

export const Select = <T extends Record<string, unknown>>({
  options,
  placeholder,
  className,
  Item,
  Trigger,
  hasError,
  size,
  preset,
  disabled,
  ...selectRootProps
}: SelectProps<T>) => {
  return (
    <SelectRoot {...selectRootProps}>
      <SelectTrigger
        className={className}
        hasError={hasError}
        size={size}
        preset={preset}
        disabled={disabled}
      >
        {Trigger ? (
          <Trigger size={size} preset={preset} hasError={hasError} />
        ) : (
          <span className="truncate">
            <SelectValue placeholder={placeholder} />
          </span>
        )}
      </SelectTrigger>
      <SelectContent>
        {options?.map((option) =>
          Item ? (
            <Item {...option} key={option.value} />
          ) : (
            <SelectItemContainer key={option.value} value={option.value} disabled={option.disabled}>
              <ListItem.Content>
                <ListItem.Label>
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                </ListItem.Label>
              </ListItem.Content>
              <ListItem.Suffix>
                <SelectPrimitive.ItemIndicator>
                  <IconCheck className="h-5 w-5" />
                </SelectPrimitive.ItemIndicator>
              </ListItem.Suffix>
            </SelectItemContainer>
          ),
        )}
      </SelectContent>
    </SelectRoot>
  );
};

Select.Content = SelectContent;
Select.Group = SelectGroup;
Select.Item = SelectItem;
Select.ItemContainer = SelectItemContainer;
Select.ItemIndicator = SelectItemIndicator;
Select.ItemText = SelectItemText;
Select.Label = SelectLabel;
Select.Root = SelectRoot;
Select.Separator = SelectSeparator;
Select.Trigger = SelectTrigger;
Select.Value = SelectValue;
