import { useState } from 'react';

import { FormField } from '../form-field/FormField';
import { FormFieldProps } from '../form-field/FormField.types';
import { Select } from './select/Select';
import { TimePickerProps, TimePickerTrigger } from './TimePicker';
import { generateTimePickerSteps, stepsToOptions } from './timePickerLogic';

export type TimeRangePickerProps = Omit<
  TimePickerProps,
  'value' | 'onChange' | 'onValueChange' | 'onOpenChange'
> & {
  value?: { from?: string; to?: string } | undefined;
  onValueChange?: (event: { from?: string; to?: string }) => void;
  hasErrorFrom?: boolean;
  hasErrorTo?: boolean;
  errorText?: string;
};

export const TimeRangePicker = ({
  min,
  max,
  intervalInMinutes,
  value,
  hasErrorFrom,
  hasErrorTo,
  onValueChange,
  size,
  withPrefix,
  format = '24h',
  disabled,
  ...formFieldProps
}: TimeRangePickerProps) => {
  const [localValue, setLocalValue] = useState(value);

  const onFromChange = (from: string) => {
    const newValue = {
      ...localValue,
      from,
    };
    setLocalValue(newValue);
    onValueChange?.(newValue);
  };

  const onToChange = (to: string) => {
    const newValue = {
      ...localValue,
      to,
    };
    setLocalValue(newValue);
    onValueChange?.(newValue);
  };

  const fromSteps = generateTimePickerSteps({
    min,
    max: localValue?.to || max,
    interval: intervalInMinutes,
    mode: 'from',
  });
  const fromOptions = stepsToOptions(fromSteps, format);

  const toSteps = generateTimePickerSteps({
    min: localValue?.from || min,
    max,
    interval: intervalInMinutes,
    mode: 'to',
  });
  const toOptions = stepsToOptions(toSteps, format);

  return (
    <FormField {...(formFieldProps as Omit<FormFieldProps, 'children'>)}>
      <div className="flex flex-row gap-2">
        <Select
          hasError={hasErrorFrom}
          options={fromOptions}
          placeholder="Start time"
          value={localValue?.from}
          onValueChange={onFromChange}
          size={size}
          Trigger={withPrefix ? TimePickerTrigger('From') : undefined}
          disabled={disabled}
        />
        <Select
          hasError={hasErrorTo}
          options={toOptions}
          placeholder="End time"
          value={localValue?.to}
          onValueChange={onToChange}
          size={size}
          Trigger={withPrefix ? TimePickerTrigger('To') : undefined}
          disabled={disabled}
        />
      </div>
    </FormField>
  );
};
