import { useMemo } from 'react';

import { Select } from '../select/Select';
import { generateTimePickerSteps, stepsToOptions } from './Timepicker.logic';
import { TimePickerProps } from './Timepicker.types';

export const TimePicker = ({
  min,
  max,
  intervalInMinutes,
  format = '24h',
  mode,
  placeholder = 'Time',
  ...selectProps
}: TimePickerProps) => {
  const options = useMemo(
    () =>
      stepsToOptions(
        generateTimePickerSteps({ min, max, interval: intervalInMinutes, mode }),
        format,
      ),
    [min, max, intervalInMinutes, format, mode],
  );

  return <Select options={options} placeholder={placeholder} {...selectProps} />;
};
