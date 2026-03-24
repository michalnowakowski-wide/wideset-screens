import * as SelectPrimitive from '@radix-ui/react-select';
import React, { useMemo, useState } from 'react';
import { IconClose } from 'src/icons';
import { cn } from 'src/lib/utils';

import { IconButton } from '../button/IconButton';
import { ListItem } from '../list-item/ListItem';
import type { SelectProps } from './Select.types';
import {
  selectClearButtonIconVariants,
  selectClearButtonVariants,
  selectValueLeftPaddingVariants,
  selectValuePrefixVariants,
} from './Select.variants';
import { SelectContent } from './SelectContent';
import { SelectLabel } from './SelectLabel';
import { SelectOption } from './SelectOption';
import { SelectSeparator } from './SelectSeparator';
import { SelectTrigger } from './SelectTrigger';

export const Select = ({
  options,
  placeholder,
  className,
  variant = 'primary',
  size,
  preset,
  hideArrow,
  clearable,
  id,
  name,
  onClear,
  onValueChange,
  value,
  defaultValue,
  open,
  defaultOpen,
  onOpenChange,
  dir,
  required,
  disabled,
  ...triggerProps
}: SelectProps) => {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string>(defaultValue ?? '');

  const currentValue = isControlled ? value : internalValue;

  const handleValueChange = (newValue: string) => {
    if (!isControlled) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
  };

  const handleClear = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    handleValueChange('');
    onOpenChange?.(false);
    onClear?.();
  };

  const optionsList = useMemo(
    () =>
      options?.map((option) => (
        <SelectOption
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          variant={option.variant}
          className={currentValue === option.value ? 'bg-dynamic-secondary-alpha-default' : ''}
        >
          {option.prefix && <ListItem.Prefix>{option.prefix}</ListItem.Prefix>}
          <ListItem.Label>{option.label}</ListItem.Label>
        </SelectOption>
      )),
    [options, currentValue],
  );

  const hasValue = Boolean(currentValue) && currentValue !== '';

  const selectedOption = options?.find((option) => option.value === currentValue);
  const hasPrefix = Boolean(selectedOption?.prefix);
  const hasClearButton = clearable && hasValue && !disabled;

  return (
    <SelectPrimitive.Root
      onValueChange={handleValueChange}
      value={currentValue}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      dir={dir}
      required={required}
      disabled={disabled}
      name={name}
    >
      <SelectTrigger
        className={className}
        variant={variant}
        size={size}
        preset={preset}
        disabled={disabled}
        hideArrow={hideArrow}
        id={id}
        name={name}
        {...triggerProps}
      >
        <div className={cn(hasPrefix ? 'flex h-full items-center' : 'truncate')}>
          {hasPrefix && (
            <div className={cn(selectValuePrefixVariants({ size }))} data-disabled={disabled}>
              {selectedOption?.prefix}
            </div>
          )}
          {hasValue ? (
            <span
              className={cn(
                'min-w-0 flex-1',
                hasClearButton && selectValueLeftPaddingVariants({ size }),
              )}
            >
              {selectedOption?.label}
            </span>
          ) : (
            <SelectPrimitive.Value
              placeholder={placeholder}
              className={cn(
                'min-w-0 flex-1',
                hasClearButton && selectValueLeftPaddingVariants({ size }),
              )}
            />
          )}
        </div>
        {hasClearButton && (
          <IconButton
            onClick={handleClear}
            aria-label="Clear selection"
            icon={IconClose}
            preset="ghost"
            variant="secondary"
            className={selectClearButtonVariants({ size, hideArrow })}
            iconClassName={selectClearButtonIconVariants({ size })}
          />
        )}
      </SelectTrigger>
      <SelectContent>{optionsList}</SelectContent>
    </SelectPrimitive.Root>
  );
};

Select.Root = SelectPrimitive.Root;
Select.Group = SelectPrimitive.Group;
Select.Value = SelectPrimitive.Value;
Select.ItemText = SelectPrimitive.ItemText;
Select.ItemIndicator = SelectPrimitive.ItemIndicator;
Select.Content = SelectContent;
Select.Option = SelectOption;
Select.Label = SelectLabel;
Select.Separator = SelectSeparator;
Select.Trigger = SelectTrigger;
