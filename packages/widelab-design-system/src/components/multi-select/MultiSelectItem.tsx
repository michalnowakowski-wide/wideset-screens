import type { ComponentProps } from 'react';

import { Checkbox } from '../checkbox/Checkbox';
import { DropdownMenu } from '../dropdown/DropdownMenu';
import { ListItem } from '../list-item/ListItem';
import { SelectOption } from '../select/SelectOption';
import type { MultiSelectItemProps } from './MultiSelect.types';

export const MultiSelectItem = ({
  option,
  isSelected,
  isDisabled,
  onSelect,
}: MultiSelectItemProps) => {
  const handleSelect: NonNullable<ComponentProps<typeof DropdownMenu.Item>['onSelect']> = (
    event,
  ) => {
    event.preventDefault();

    if (isDisabled) {
      return;
    }

    onSelect();
  };

  return (
    <DropdownMenu.Item disabled={isDisabled} onSelect={handleSelect} variant={option.variant}>
      <SelectOption
        usePrimitive={false}
        value={option.value}
        disabled={isDisabled}
        variant={option.variant}
        className="bg-transparent! hover:bg-transparent! active:bg-transparent!"
      >
        <ListItem.Prefix>
          <Checkbox
            checked={isSelected}
            disabled={isDisabled}
            className="pointer-events-none"
            tabIndex={-1}
          />
        </ListItem.Prefix>
        {option.prefix && <ListItem.Prefix>{option.prefix}</ListItem.Prefix>}
        <ListItem.Label>{option.label}</ListItem.Label>
      </SelectOption>
    </DropdownMenu.Item>
  );
};
