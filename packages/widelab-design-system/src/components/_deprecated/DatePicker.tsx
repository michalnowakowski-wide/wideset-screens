import React from 'react';

import { DateRangePicker, DateRangePickerProps } from './DateRangePicker';
import { DateSinglePicker, DateSinglePickerProps } from './DateSinglePicker';
import { TextInputProps } from './TextInput';

export type DatePickerCommonProps = {
  className?: string;
  dateFormat?: string;
  placeholder?: string;
  size?: TextInputProps['size'];
  closeOnSelect?: boolean;
  hasError?: boolean;
  disabled?: boolean;
  footer?: React.ReactNode;
};

export type DatePickerProps = DateSinglePickerProps | DateRangePickerProps;

export const DatePicker = ({ mode = 'single', ...props }: DatePickerProps) => {
  if (mode === 'single') {
    return <DateSinglePicker {...(props as DateSinglePickerProps)} />;
  }

  return <DateRangePicker {...(props as DateRangePickerProps)} />;
};
