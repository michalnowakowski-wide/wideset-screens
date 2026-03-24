import { type MouseEvent, useMemo, useState } from 'react';
import { IconClose } from 'src/icons';
import { cn } from 'src/lib/utils';

import { IconButton } from '../button/IconButton';
import { DropdownMenu } from '../dropdown/DropdownMenu';
import {
  selectClearButtonIconVariants,
  selectClearButtonVariants,
} from '../select/Select.variants';
import { SelectContent } from '../select/SelectContent';
import { SelectTrigger } from '../select/SelectTrigger';
import type { MultiSelectProps } from './MultiSelect.types';
import { multiSelectTriggerVariants } from './MultiSelect.variants';
import { MultiSelectItem } from './MultiSelectItem';
import { MultiSelectValue } from './MultiSelectValue';

const MultiSelectBase = ({
  options = [],
  className,
  id,
  name,
  placeholder,
  hideArrow,
  size,
  preset,
  variant = 'primary',
  value,
  defaultValue,
  onValueChange,
  disabled,
  clearable,
  onClear,
  maxVisibleTags,
  multiValuesLabel,
  portalContainer,
  open,
  defaultOpen,
  onOpenChange,
  modal,
  ...triggerProps
}: MultiSelectProps) => {
  const isControlled = value !== undefined;
  const isOpenControlled = open !== undefined;

  const [internalValue, setInternalValue] = useState<string[]>(defaultValue ?? []);
  const [internalOpen, setInternalOpen] = useState<boolean>(defaultOpen ?? false);

  const selectedValues = isControlled ? value : internalValue;
  const currentOpen = isOpenControlled ? open : internalOpen;

  const optionsMap = useMemo(
    () =>
      options.reduce<Record<string, (typeof options)[number]>>(
        (acc, option) => ({
          ...acc,
          [option.value]: option,
        }),
        {},
      ),
    [options],
  );

  const selectedOptions = useMemo(
    () =>
      selectedValues.map((selectedValue) => {
        const option = optionsMap[selectedValue];
        return {
          value: selectedValue,
          label: option?.label ?? selectedValue,
        };
      }),
    [selectedValues, optionsMap],
  );

  const hasValue = selectedOptions.length > 0;

  const areTagsVisible = hasValue && selectedOptions.length <= (maxVisibleTags ?? 2);
  const hasClearButton = clearable && hasValue && !disabled;

  const setSelected = (newValues: string[]) => {
    if (!isControlled) {
      setInternalValue(newValues);
    }
    onValueChange?.(newValues);
  };

  const handleItemSelect = (optionValue: string, isSelected: boolean) => {
    if (isSelected) {
      setSelected(selectedValues.filter((valueItem) => valueItem !== optionValue));
      return;
    }

    setSelected([...selectedValues, optionValue]);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (disabled) {
      if (!isOpenControlled) {
        setInternalOpen(false);
      }
      onOpenChange?.(false);
      return;
    }

    if (!isOpenControlled) {
      setInternalOpen(nextOpen);
    }
    onOpenChange?.(nextOpen);
  };

  const handleClearClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setSelected([]);
    onOpenChange?.(false);
    onClear?.();
  };

  return (
    <div className="relative w-full">
      <DropdownMenu.Root open={currentOpen} onOpenChange={handleOpenChange} modal={modal}>
        <DropdownMenu.Trigger asChild>
          <SelectTrigger
            id={id}
            name={name}
            type="button"
            disabled={disabled}
            className={cn(multiSelectTriggerVariants({ size }), className)}
            size={size}
            preset={preset}
            variant={variant}
            hideArrow={hideArrow}
            usePrimitive={false}
            {...triggerProps}
            data-disabled={disabled}
          >
            <div
              className={cn(
                'flex min-w-0 flex-1 items-center gap-2 overflow-hidden',
                hasClearButton && 'pr-11',
              )}
            >
              <MultiSelectValue
                hasValue={hasValue}
                placeholder={placeholder}
                areTagsVisible={areTagsVisible}
                selectedOptions={selectedOptions}
                size={size}
                hasClearButton={hasClearButton}
                multiValuesLabel={multiValuesLabel}
                onRemoveValue={(optionValue) => {
                  setSelected(selectedValues.filter((valueItem) => valueItem !== optionValue));
                }}
              />
            </div>
          </SelectTrigger>
        </DropdownMenu.Trigger>

        <SelectContent
          usePrimitive={false}
          portalContainer={portalContainer}
          align="start"
          sideOffset={4}
        >
          {options.map((option) => {
            const isSelected = selectedValues.includes(option.value);
            const isOptionDisabled = Boolean(disabled || option.disabled);

            return (
              <MultiSelectItem
                key={option.value}
                option={option}
                isSelected={isSelected}
                isDisabled={isOptionDisabled}
                onSelect={() => {
                  handleItemSelect(option.value, isSelected);
                }}
              />
            );
          })}
        </SelectContent>
      </DropdownMenu.Root>

      {hasClearButton && (
        <IconButton
          onClick={handleClearClick}
          aria-label="Clear selection"
          icon={IconClose}
          preset="ghost"
          variant="secondary"
          className={selectClearButtonVariants({
            size,
            hideArrow,
          })}
          iconClassName={selectClearButtonIconVariants({ size })}
        />
      )}
    </div>
  );
};

type MultiSelectComponent = typeof MultiSelectBase & {
  Root: typeof DropdownMenu.Root;
  Trigger: typeof DropdownMenu.Trigger;
  Content: typeof SelectContent;
  Item: typeof MultiSelectItem;
  Group: typeof DropdownMenu.Group;
  Label: typeof DropdownMenu.Label;
  Separator: typeof DropdownMenu.Separator;
};

export const MultiSelect = MultiSelectBase as MultiSelectComponent;

MultiSelect.Root = DropdownMenu.Root;
MultiSelect.Trigger = DropdownMenu.Trigger;
MultiSelect.Content = SelectContent;
MultiSelect.Item = MultiSelectItem;
MultiSelect.Group = DropdownMenu.Group;
MultiSelect.Label = DropdownMenu.Label;
MultiSelect.Separator = DropdownMenu.Separator;
