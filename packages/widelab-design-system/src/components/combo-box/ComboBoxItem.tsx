import React, { useCallback } from 'react';
import { cn } from 'src/lib/utils';

import { ListItem } from '../list-item/ListItem';
import { useComboBoxContext } from './ComboBox.context';
import { ComboBoxItemProps } from './ComboBox.types';
import { ComboBoxHighlightedLabel } from './ComboBoxHighlightedLabel';

const ComboBoxItem = React.forwardRef<HTMLLIElement, ComboBoxItemProps>(
  ({ children, value, isHighlighted, className, onClick, onMouseEnter, ...props }, ref) => {
    const context = useComboBoxContext();
    const contextOption = context.filteredOptions.find((option) => option.value === value);
    const optionIndex = context.filteredOptions.findIndex((option) => option.value === value);

    const disabled = props.disabled ?? contextOption?.disabled;
    const isSelected = props.isSelected ?? context.currentValue === value;
    const itemVariant = props.variant ?? contextOption?.variant;
    const isItemHighlighted = isHighlighted ?? context.highlightedIndex === optionIndex;
    const itemChildren =
      children ??
      (contextOption ? (
        <>
          {contextOption.prefix && <ListItem.Prefix>{contextOption.prefix}</ListItem.Prefix>}
          <ListItem.Content>
            <ListItem.Label>
              <ComboBoxHighlightedLabel label={contextOption.label} search={context.search} />
            </ListItem.Label>
          </ListItem.Content>
        </>
      ) : null);

    const handleClick = useCallback(
      (event: React.MouseEvent<HTMLLIElement>) => {
        if (disabled) return;

        if (contextOption) {
          context.onSelect(contextOption);
        } else {
          context.onOpenChange(false);
        }
        onClick?.(event);
      },
      [context, contextOption, onClick, disabled],
    );

    const handleKeyDown = useCallback(
      (event: React.KeyboardEvent<HTMLLIElement>) => {
        if (disabled) return;

        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          event.currentTarget.click();
        }
      },
      [disabled],
    );

    const handleMouseEnter = useCallback(
      (event: React.MouseEvent<HTMLLIElement>) => {
        if (disabled || optionIndex < 0) return;

        context.onItemMouseEnter(optionIndex);
        onMouseEnter?.(event);
      },
      [context, disabled, onMouseEnter, optionIndex],
    );

    const handleMouseDown = useCallback((event: React.MouseEvent<HTMLLIElement>) => {
      event.preventDefault();
    }, []);

    return (
      <li
        ref={ref}
        role="option"
        aria-selected={isSelected}
        aria-disabled={disabled}
        data-highlighted={isItemHighlighted}
        data-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : 0}
        onMouseDown={handleMouseDown}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onMouseEnter={handleMouseEnter}
        className={cn('list-none', className)}
        {...props}
      >
        <ListItem
          variant={itemVariant}
          disabled={disabled}
          data-state={isSelected ? 'checked' : undefined}
          data-highlighted={isItemHighlighted || undefined}
          className={cn(
            !isSelected &&
              isItemHighlighted &&
              !disabled &&
              (itemVariant === 'danger'
                ? 'bg-dynamic-background-danger-alpha-default text-dynamic-danger-default'
                : 'bg-dynamic-secondary-alpha-hover text-dynamic-secondary-default'),
          )}
        >
          <div className="flex min-w-0 flex-1 flex-row items-center gap-5 overflow-hidden">
            {itemChildren}
          </div>
        </ListItem>
      </li>
    );
  },
);

ComboBoxItem.displayName = 'ComboBox.Item';

export { ComboBoxItem };
