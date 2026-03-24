import './calendar.scss';

import { addMonths, format, startOfMonth } from 'date-fns';
import * as React from 'react';
import { DayPicker, DayPickerProps } from 'react-day-picker';
import {
  IconArrowLeft,
  IconArrowRight,
  IconDoubleArrowLeft,
  IconDoubleArrowRight,
} from 'src/icons';
import { cn } from 'src/lib/utils';

import { IconButton } from './IconButton';

export type CalendarProps = DayPickerProps & {
  helperText?: React.ReactNode;
};

const getInitialMonth = (props: DayPickerProps): Date => {
  if (props.mode === 'range' && props.selected?.from instanceof Date) {
    return startOfMonth(props.selected.from);
  }

  if (props.mode === 'single' && props.selected instanceof Date) {
    return startOfMonth(props.selected);
  }

  return new Date();
};

const Calendar = ({
  className,
  classNames,
  showOutsideDays = false,
  components,
  footer,
  ...props
}: CalendarProps) => {
  const initialMonth = getInitialMonth(props);

  const [month, setMonth] = React.useState<Date>(initialMonth);

  const onNextMonth = () => {
    setMonth((prev) => {
      return addMonths(prev, 1);
    });
  };

  const onPrevMonth = () => {
    setMonth((prev) => {
      return addMonths(prev, -1);
    });
  };

  const onNextYear = () => {
    setMonth((prev) => {
      return addMonths(prev, 12);
    });
  };

  const onPrevYear = () => {
    setMonth((prev) => {
      return addMonths(prev, -12);
    });
  };

  return (
    <DayPicker
      month={month}
      onMonthChange={setMonth}
      showOutsideDays={showOutsideDays}
      className={cn('p-2', className)}
      classNames={{
        chevron: 'hidden',
        months: 'flex flex-row space-x-4 space-y-0',
        month_caption: 'flex justify-center items-center relative h-12',
        weekday: 'typography-caption-md text-static-text-subtle text-center w-10 h-8 p-0',
        month_grid: 'w-full border-collapse space-y-1',
        day: 'calendar-cell',
        day_button: 'calendar-day',
        range_start: 'calendar-day-range-start',
        range_end: 'calendar-day-range-end',
        selected: 'calendar-day-selected',
        today: 'calendar-day-today',
        disabled: 'text-dynamic-text-secondary-disabled',
        range_middle: 'calendar-day-range-middle',
        ...classNames,
      }}
      components={{
        MonthCaption: ({ calendarMonth }) => {
          return (
            <div className="flex h-12 items-center gap-2">
              <IconButton
                Icon={IconDoubleArrowLeft}
                preset="ghost"
                variant="secondary"
                size="md"
                onClick={onPrevYear}
              />
              <IconButton
                Icon={IconArrowLeft}
                preset="ghost"
                variant="secondary"
                size="md"
                onClick={onPrevMonth}
              />
              <div className="text-static-text-strong typography-label-strong-md grow text-center">
                {format(calendarMonth.date, 'MMM yyyy')}
              </div>
              <IconButton
                Icon={IconArrowRight}
                preset="ghost"
                variant="secondary"
                size="md"
                onClick={onNextMonth}
              />
              <IconButton
                Icon={IconDoubleArrowRight}
                preset="ghost"
                variant="secondary"
                size="md"
                onClick={onNextYear}
              />
            </div>
          );
        },
        ...components,
      }}
      footer={
        typeof footer === 'string' ? (
          <div className="text-static-text-subtle typography-caption-md mt-1 py-0.5 text-center">
            {footer}
          </div>
        ) : (
          footer
        )
      }
      {...props}
    />
  );
};
Calendar.displayName = 'Calendar';

export { Calendar };
