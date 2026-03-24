import React, { useState } from 'react';
import { IconClose } from 'src/icons';
import { cn } from 'src/lib/utils';

import { IconButton } from '../button/IconButton';
import { TextInputContext } from './TextInput.context';
import { TextInputProps, TextInputWithSubComponents } from './TextInput.types';
import {
  textInputClearButtonIconVariants,
  textInputClearButtonVariants,
  textInputVariants,
} from './TextInput.variants';
import { TextInputButton } from './TextInputButton';
import { TextInputIcon } from './TextInputIcon';
import { TextInputIconButton } from './TextInputIconButton';
import { TextInputInput } from './TextInputInput';
import { TextInputPrefix } from './TextInputPrefix';
import { TextInputSuffix } from './TextInputSuffix';

const TextInput = React.forwardRef<HTMLDivElement, TextInputProps>(
  (
    {
      size = 'md',
      variant,
      disabled = false,
      children,
      className,
      preset,
      clearable,
      onClear,
      value,
      defaultValue,
      onChange,
      ...props
    },
    ref,
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const isControlled = value !== undefined;

    const [internalValue, setInternalValue] = useState(defaultValue ?? '');
    const currentValue = (isControlled ? value : internalValue) ?? '';

    const hasTextInputInputChild = React.Children.toArray(children).some(
      (child) => React.isValidElement(child) && child.type === TextInputInput,
    );
    const isActuallyClearable = clearable && (!children || hasTextInputInputChild);
    const hasClearButton = isActuallyClearable && currentValue !== '' && !disabled;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setInternalValue(e.target.value);
      onChange?.(e);
    };

    const handleClear = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();

      if (isControlled) {
        onChange?.({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>);
      } else {
        setInternalValue('');
      }

      onClear?.();
      inputRef.current?.focus();
    };

    const controlledInputProps =
      isActuallyClearable || isControlled
        ? { value: String(currentValue), onChange: handleChange }
        : undefined;

    const inputProps = children
      ? undefined
      : {
          ...props,
          ...(controlledInputProps ?? { defaultValue, onChange }),
          disabled,
        };

    return (
      <TextInputContext.Provider
        value={{
          size,
          variant,
          disabled,
          inputRef,
          clearable: isActuallyClearable,
          hasClearButton,
          controlledInputProps,
        }}
      >
        <div
          className={cn(
            textInputVariants({ size, variant, preset }),
            hasClearButton && 'relative',
            className,
          )}
          ref={ref}
          data-disabled={disabled}
          data-danger={variant === 'danger'}
        >
          {children || <TextInputInput {...inputProps} />}
          {hasClearButton && (
            <IconButton
              aria-label="Clear"
              icon={IconClose}
              iconClassName={textInputClearButtonIconVariants({ size })}
              preset="ghost"
              variant="secondary"
              className={textInputClearButtonVariants({ size })}
              onClick={handleClear}
            />
          )}
        </div>
      </TextInputContext.Provider>
    );
  },
) as TextInputWithSubComponents;

TextInput.displayName = 'TextInput';

TextInput.variants = textInputVariants;
TextInput.Prefix = TextInputPrefix;
TextInput.Suffix = TextInputSuffix;
TextInput.Input = TextInputInput;
TextInput.IconButton = TextInputIconButton;
TextInput.Button = TextInputButton;
TextInput.Icon = TextInputIcon;

export { TextInput };
