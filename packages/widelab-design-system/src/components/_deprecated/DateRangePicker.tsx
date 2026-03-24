import { isEqual } from 'lodash';
import { useEffect, useState } from 'react';
import { DateRange, OnSelectHandler, PropsRange } from 'react-day-picker';
import { formatDateToISOString, formatISODateToAnotherFormat, parseISODate } from 'src/logic/date';
import { DateStringRange } from 'src/types/date.types';

import { Calendar } from './Calendar';
import { DatePickerCommonProps } from './DatePicker';
import { DatePickerTrigger } from './DatePickerTrigger';
import { Popover } from './Popover';

export type DateRangePickerProps = DatePickerCommonProps &
  Omit<PropsRange, 'selected' | 'onSelect'> & {
    defaultSelected?: DateStringRange;
    selected?: DateStringRange;
    onSelect?: (range: DateStringRange) => void;
  };

const rangeDatesToStrings = (dateRange: DateRange | undefined): DateStringRange => {
  return dateRange
    ? {
        from: formatDateToISOString(dateRange?.from),
        to: formatDateToISOString(dateRange?.to),
      }
    : undefined;
};

const rangeStringsToDates = (dateStringRange: DateStringRange): DateRange | undefined => {
  return dateStringRange
    ? {
        from: parseISODate(dateStringRange?.from),
        to: parseISODate(dateStringRange?.to),
      }
    : undefined;
};

const formatRangeStrings = (
  dateStringRange: DateStringRange,
  dateFormat: string = 'MMM d, yyyy',
): DateStringRange => {
  return dateStringRange
    ? {
        from: formatISODateToAnotherFormat(dateStringRange.from, dateFormat),
        to: formatISODateToAnotherFormat(dateStringRange.to, dateFormat),
      }
    : undefined;
};

export const DateRangePicker = ({
  className,
  onSelect,
  dateFormat,
  placeholder,
  selected,
  defaultSelected,
  size,
  closeOnSelect = true,
  hasError,
  disabled,
  ...props
}: DateRangePickerProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [range, setRange] = useState<DateStringRange | undefined>(selected || defaultSelected);

  const handleDateSelect: OnSelectHandler<DateRange | undefined> = (newRange) => {
    const newRangeString = rangeDatesToStrings(newRange);

    setRange(newRangeString);
    closeOnSelect && newRangeString?.to && setIsOpen(false);
    if (onSelect) onSelect(newRangeString);
  };

  const getInputValue = () => {
    const formatedRange = formatRangeStrings(range, dateFormat);
    const { from, to } = formatedRange || {};
    if (!from && !to) {
      return '';
    }
    return from && to ? `${from} - ${to}` : from || to;
  };

  useEffect(() => {
    if (selected && !isEqual(selected, range)) {
      setRange(selected);
    }
  }, [selected, range, setRange]);

  return (
    <Popover onOpenChange={setIsOpen} open={isOpen}>
      <Popover.Trigger asChild>
        <DatePickerTrigger
          className={className}
          value={getInputValue()}
          placeholder={placeholder || 'Date range'}
          size={size}
          hasError={hasError}
          disabled={disabled}
        />
      </Popover.Trigger>
      <Popover.Content align="start">
        <Calendar
          {...props}
          selected={rangeStringsToDates(range)}
          onSelect={handleDateSelect}
          mode="range"
          numberOfMonths={2}
        />
      </Popover.Content>
    </Popover>
  );
};
