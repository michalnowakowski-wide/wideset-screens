import { isEqual } from 'lodash';
import { useEffect, useState } from 'react';
import { OnSelectHandler, PropsSingle } from 'react-day-picker';
import { formatDateToISOString, formatISODateToAnotherFormat, parseISODate } from 'src/logic/date';

import { Calendar } from './Calendar';
import { DatePickerCommonProps } from './DatePicker';
import { DatePickerTrigger } from './DatePickerTrigger';
import { Popover } from './Popover';

export type DateSinglePickerProps = DatePickerCommonProps &
  Omit<PropsSingle, 'mode' | 'selected' | 'onSelect'> & { mode?: 'single' } & {
    defaultSelected?: string;
    selected?: string;
    onSelect?: (day?: string) => void;
  };

export const DateSinglePicker = ({
  className,
  onSelect,
  selected,
  defaultSelected,
  dateFormat,
  placeholder,
  size,
  closeOnSelect = true,
  hasError,
  disabled,
  ...props
}: DateSinglePickerProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [date, setDate] = useState<string | undefined>(selected || defaultSelected);

  const onChange: OnSelectHandler<Date | undefined> = (selected) => {
    const dateString = formatDateToISOString(selected);
    setDate(dateString);
    closeOnSelect && setIsOpen(false);
    if (onSelect) onSelect(dateString);
  };

  useEffect(() => {
    if (selected && !isEqual(selected, date)) {
      setDate(selected);
    }
  }, [selected, date, setDate]);

  return (
    <Popover onOpenChange={setIsOpen} open={isOpen}>
      <Popover.Trigger asChild>
        <DatePickerTrigger
          className={className}
          placeholder={placeholder || 'Pick a date'}
          value={formatISODateToAnotherFormat(date, dateFormat) || ''}
          size={size}
          hasError={hasError}
          disabled={disabled}
        />
      </Popover.Trigger>
      <Popover.Content align="start">
        <Calendar {...props} selected={parseISODate(date)} onSelect={onChange} mode="single" />
      </Popover.Content>
    </Popover>
  );
};
