import { SelectProps } from '../select/Select.types';

export type TimePickerProps = {
  min?: string;
  max?: string;
  intervalInMinutes?: number;
  format?: '12h' | '24h';
  mode?: 'from' | 'to';
} & Omit<SelectProps, 'options'>;
