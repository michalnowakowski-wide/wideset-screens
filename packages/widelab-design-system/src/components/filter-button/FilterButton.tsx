// TODO: revisit when Command, ListItem and Popover components are ready

import { xor } from 'lodash';
import React, { useMemo, useState } from 'react';
import { Command } from 'src/components/_deprecated/Command';
import { ListItem } from 'src/components/_deprecated/ListItem';
import { Popover } from 'src/components/_deprecated/Popover';
import { Checkbox } from 'src/components/checkbox/Checkbox';
import { IconArrowDown, IconClose } from 'src/icons';
import { cn } from 'src/lib/utils';

import type { FilterButtonProps } from './FilterButton.types';
import { filterButtonTriggerVariants } from './FilterButton.variants';

export const FilterButton = React.forwardRef<HTMLButtonElement, FilterButtonProps>(
  (
    {
      className,
      options,
      placeholder = 'Filter',
      onChange,
      value,
      defaultValue,
      label = 'Filter',
      size,
      disabled,
    },
    ref,
  ) => {
    const isControlled = value !== undefined;
    const [innerValue, setInnerValue] = useState<string[]>(isControlled ? [] : defaultValue || []);
    const selectedValues = isControlled ? value : innerValue;

    const handleSelect = (optionValue: string) => {
      if (disabled) return;

      const updatedValues = xor(selectedValues, [optionValue]);

      if (!isControlled) {
        setInnerValue(updatedValues);
      }

      onChange(updatedValues);
    };

    const handleReset = () => {
      const emptyValue: string[] = [];

      setInnerValue(emptyValue);
      onChange(emptyValue);
    };

    const displayedValue = useMemo(() => {
      if (!selectedValues.length) return;

      return selectedValues.length > 1
        ? `${selectedValues[0]}, +${selectedValues.length - 1}`
        : selectedValues[0];
    }, [selectedValues]);

    return (
      <Popover>
        <Popover.Trigger asChild>
          <button
            className={cn(
              filterButtonTriggerVariants({ size, selected: selectedValues.length > 0, disabled }),
              className,
            )}
            ref={ref}
          >
            {selectedValues.length > 0 && <span>{label}</span>}
            {displayedValue && (
              <span className="text-dynamic-primary-default typography-label-strong-md text-[length:inherit]">
                {displayedValue}
              </span>
            )}
            {!selectedValues.length && <span>{placeholder}</span>}
            {selectedValues.length > 0 ? (
              <IconClose
                onClick={(e) => {
                  e.stopPropagation();
                  handleReset();
                }}
              />
            ) : (
              <IconArrowDown />
            )}
          </button>
        </Popover.Trigger>
        <Popover.Content className="min-w-(--radix-popover-trigger-width)">
          <Command>
            <Command.List className="overflow-y-hidden hover:overflow-y-auto">
              {options.map((option) => (
                <Command.Item
                  key={option.value}
                  onSelect={() => handleSelect(option.value)}
                  disabled={option.disabled}
                  className={cn({
                    'bg-dynamic-background-primary-opacity-default': selectedValues.includes(
                      option.value,
                    ),
                  })}
                >
                  <ListItem.Prefix>
                    <Checkbox
                      checked={selectedValues.includes(option.value)}
                      className="pointer-events-none"
                      tabIndex={-1}
                    />
                  </ListItem.Prefix>
                  <ListItem.Label>{option.label}</ListItem.Label>
                </Command.Item>
              ))}
            </Command.List>
          </Command>
        </Popover.Content>
      </Popover>
    );
  },
);

FilterButton.displayName = 'FilterButton';

export type { FilterButtonOption, FilterButtonProps } from './FilterButton.types';
export { filterButtonTriggerVariants } from './FilterButton.variants';
