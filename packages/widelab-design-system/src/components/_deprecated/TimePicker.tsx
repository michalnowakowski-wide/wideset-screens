import { cn } from 'src/lib/utils';

import { Select, SelectProps } from './select/Select';
import { SelectField, SelectFieldProps } from './select/SelectField';
import { generateTimePickerSteps, stepsToOptions } from './timePickerLogic';

export type TimePickerProps = {
  min?: string;
  max?: string;
  intervalInMinutes?: number;
  withPrefix?: boolean;
  format?: '12h' | '24h';
} & Omit<SelectFieldProps<Record<string, string>>, 'options'>;

export const TimePickerTrigger = (label: string) => {
  const Trigger: SelectProps<Record<string, string>>['Trigger'] = ({ size }) => (
    <div className="flex grow justify-between pr-2">
      <span
        className={cn(
          'text-static-text-subtle pr-4',
          size === 'lg' ? 'typography-label-md' : 'typography-label-sm',
        )}
      >
        {label}
      </span>
      <Select.Value placeholder="Time" />
    </div>
  );
  return Trigger;
};

export const TimePicker = ({
  min,
  max,
  intervalInMinutes,
  withPrefix,
  format = '24h',
  ...selectProps
}: TimePickerProps) => {
  const steps = generateTimePickerSteps({ min, max, interval: intervalInMinutes });
  const options = stepsToOptions(steps, format);
  return (
    <SelectField
      options={options}
      {...selectProps}
      Trigger={withPrefix ? TimePickerTrigger('From') : undefined}
    />
  );
};
