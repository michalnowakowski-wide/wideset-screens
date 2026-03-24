import './numberInput.scss';

import React, { useEffect, useState } from 'react';
import { IconAdd, IconRemove } from 'src/icons';

import { TextInput, TextInputProps } from './TextInput';

type NumberInputWithSubComponents = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<NumberInputProps> & React.RefAttributes<HTMLInputElement>
>;

export type NumberInputProps = TextInputProps &
  Omit<TextInputProps, 'onChange'> & {
    onChange?: (value: string | number) => void;
    allowNegative?: boolean;
    allowDecimal?: boolean;
    maxDecimalDigits?: number;
  };

const roundValue = (value: number, decimalPlaces: number) =>
  Math.round(value * Math.pow(10, decimalPlaces)) / Math.pow(10, decimalPlaces);

const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  (
    {
      children,
      defaultValue,
      value,
      onChange,
      hasError,
      allowNegative = false,
      allowDecimal = false,
      maxDecimalDigits = 2,
      ...props
    }: NumberInputProps,
    ref,
  ) => {
    const [internalValue, setInternalValue] = useState(defaultValue || value || '');

    useEffect(() => {
      if (value !== undefined) {
        setInternalValue(value);
      }
    }, [value]);

    const increment = () => {
      const newValue = (Number(internalValue) || 0) + 1;
      const newValueRounded = allowDecimal ? roundValue(newValue, maxDecimalDigits) : newValue;
      onChange?.(newValueRounded);
      setInternalValue(newValueRounded);
    };

    const decrement = () => {
      const newValue = (Number(internalValue) || 0) - 1;
      if (newValue < 0 && !allowNegative) return;
      const newValueRounded = allowDecimal ? roundValue(newValue, maxDecimalDigits) : newValue;
      onChange?.(newValueRounded);
      setInternalValue(newValueRounded);
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = event.target.value;

      if (maxDecimalDigits !== undefined) {
        const parts = newValue.split('.');
        if (parts[1] && parts[1].length > maxDecimalDigits) {
          return;
        }
      }

      if (!newValue || !isNaN(Number(newValue))) {
        setInternalValue(newValue);
        onChange && onChange(Number(newValue));
      }
    };

    const handleInput = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === '.' || event.key === 'Decimal') {
        event.preventDefault();
      }
    };

    return (
      <TextInput type="number" {...props} ref={ref} hasError={hasError}>
        {children || (
          <TextInput.Input
            {...props}
            value={internalValue}
            onChange={handleChange}
            inputMode="numeric"
            pattern={allowNegative ? '' : '^(0|[1-9][0-9]*)$'}
            onKeyDown={allowDecimal ? undefined : handleInput}
          />
        )}
        <TextInput.Suffix contained compact>
          <TextInput.IconButton Icon={IconRemove} onClick={decrement} type="button" />
        </TextInput.Suffix>
        <TextInput.Suffix contained compact>
          <TextInput.IconButton Icon={IconAdd} onClick={increment} type="button" />
        </TextInput.Suffix>
      </TextInput>
    );
  },
) as NumberInputWithSubComponents;

NumberInput.displayName = 'NumberInput';

export { NumberInput };
