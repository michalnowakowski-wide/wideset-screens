import React, { useRef } from 'react';
import { IconArrowDown } from 'src/icons';
import { cn } from 'src/lib/utils';

import { Popup } from '../popup/Popup';
import {
  selectTriggerIconVariants,
  selectTriggerVariants,
  selectValueLeftPaddingVariants,
  selectValueRightPaddingVariants,
} from '../select/Select.variants';
import { TextInput } from '../text-input/TextInput';
import { TextInputContext } from '../text-input/TextInput.context';
import { useComboBoxContext } from './ComboBox.context';
import { ComboBoxTriggerProps } from './ComboBox.types';

const ComboBoxTrigger = React.forwardRef<HTMLDivElement, ComboBoxTriggerProps>(
  (
    {
      children,
      className,
      size,
      variant,
      preset,
      disabled,
      hasPrefix,
      open,
      inputRef,
      inputValue,
      displayedLabel,
      placeholder,
      hasClearButton,
      onInputChange,
      onInputKeyDown,
      onInputBlur,
      onClick,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const context = useComboBoxContext();
    const internalInputRef = useRef<HTMLInputElement>(null);
    const isOpen = open ?? context.open;

    const resolvedInputRef = inputRef ?? context.inputRef ?? internalInputRef;
    const resolvedInputValue = inputValue ?? context.inputValue;
    const resolvedDisplayedLabel = displayedLabel ?? context.displayedLabel;
    const resolvedHasClearButton = hasClearButton ?? context.hasClearButton;

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      context.onInputChange?.(event.target.value);
      onInputChange?.(event.target.value);
    };

    const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      context.onInputKeyDown?.(event);
      onInputKeyDown?.(event);
    };

    const handleInputBlur = (event: React.FocusEvent<HTMLInputElement>) => {
      context.onInputBlur?.(event);
      onInputBlur?.(event);
    };

    const handleTriggerOpen = (
      event: React.MouseEvent<HTMLDivElement> | React.KeyboardEvent<HTMLDivElement>,
    ) => {
      if (onClick) {
        onClick(event as React.MouseEvent<HTMLDivElement>);
        if (event.defaultPrevented) return;
      }

      context.onOpenChange(true);
    };

    const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled || event.target !== event.currentTarget) return;

      onKeyDown?.(event);
      if (event.defaultPrevented) return;

      if (event.key === 'Enter') {
        handleTriggerOpen(event);
        return;
      }

      if (event.key === ' ' || event.key === 'ArrowDown') {
        event.preventDefault();
        handleTriggerOpen(event);
      }
    };

    return (
      <TextInputContext.Provider
        value={{
          size,
          variant,
          disabled,
          inputRef: resolvedInputRef,
          hasClearButton: resolvedHasClearButton,
        }}
      >
        <Popup.Trigger asChild>
          <div
            ref={ref}
            role="combobox"
            aria-controls={context.contentId}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            data-disabled={disabled}
            tabIndex={disabled ? -1 : 0}
            onKeyDown={handleTriggerKeyDown}
            className={cn(
              selectTriggerVariants({ size, preset, variant }),
              hasPrefix && 'pl-0',
              className,
            )}
            {...props}
          >
            {children}
            {isOpen ? (
              <TextInput.Input
                value={resolvedInputValue}
                onChange={handleInputChange}
                onKeyDown={handleInputKeyDown}
                onBlur={handleInputBlur}
                placeholder={resolvedDisplayedLabel || placeholder}
                className={cn(
                  'min-w-0 flex-1 px-0',
                  hasPrefix && selectValueLeftPaddingVariants({ size }),
                  resolvedHasClearButton && selectValueRightPaddingVariants({ size }),
                )}
                aria-autocomplete="list"
              />
            ) : (
              <span
                className={cn(
                  'min-w-0 flex-1 truncate',
                  !resolvedDisplayedLabel && 'text-static-subtle',
                  hasPrefix && selectValueLeftPaddingVariants({ size }),
                  resolvedHasClearButton && selectValueRightPaddingVariants({ size }),
                )}
              >
                {resolvedDisplayedLabel || placeholder}
              </span>
            )}
            <IconArrowDown
              className={cn(selectTriggerIconVariants({ size }))}
              data-disabled={disabled}
            />
          </div>
        </Popup.Trigger>
      </TextInputContext.Provider>
    );
  },
);

ComboBoxTrigger.displayName = 'ComboBox.Trigger';

export { ComboBoxTrigger };
