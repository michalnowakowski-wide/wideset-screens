import { addMonths, startOfMonth } from 'date-fns';
import * as React from 'react';
import { DayPicker } from 'react-day-picker';
import { cn } from 'src/lib/utils';

import { CalendarProps } from './Calendar.types';
import { calendarClassNames } from './Calendar.variants';
import { CalendarFooter } from './CalendarFooter';
import { CalendarMonthCaption } from './CalendarMonthCaption';
import { CalendarMonthGrid } from './CalendarMonthGrid';
import { CalendarYearGrid } from './CalendarYearGrid';

const getInitialMonth = (props: CalendarProps): Date => {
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
  yearsPerPage = 16,
  onMonthSelect,
  onYearSelect,
  month: controlledMonth,
  onMonthChange,
  ...props
}: CalendarProps) => {
  const initialMonth = controlledMonth ?? getInitialMonth(props);

  const [month, setMonth] = React.useState<Date>(initialMonth);
  const [yearPageOffset, setYearPageOffset] = React.useState(0);
  const [isMonthPickerVisible, setIsMonthPickerVisible] = React.useState(false);
  const [isYearPickerVisible, setIsYearPickerVisible] = React.useState(false);

  const rootRef = React.useRef<HTMLDivElement>(null);
  const currentMonth = controlledMonth ?? month;
  const isPickerVisible = isMonthPickerVisible || isYearPickerVisible;

  const handleMonthChange = React.useCallback(
    (nextMonth: Date) => {
      if (!controlledMonth) {
        setMonth(nextMonth);
      }
      onMonthChange?.(nextMonth);
    },
    [controlledMonth, onMonthChange],
  );

  const onNextMonth = () => handleMonthChange(addMonths(currentMonth, 1));
  const onPrevMonth = () => handleMonthChange(addMonths(currentMonth, -1));
  const onNextYear = () => handleMonthChange(addMonths(currentMonth, 12));
  const onPrevYear = () => handleMonthChange(addMonths(currentMonth, -12));

  const closeDropdowns = React.useCallback(() => {
    setIsMonthPickerVisible(false);
    setIsYearPickerVisible(false);
  }, []);

  const toggleMonthPicker = React.useCallback(() => {
    setIsYearPickerVisible(false);
    setIsMonthPickerVisible((prev) => !prev);
  }, []);

  const toggleYearPicker = React.useCallback(() => {
    setIsMonthPickerVisible(false);
    setIsYearPickerVisible((prev) => !prev);
    setYearPageOffset(0);
  }, []);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const rootElement = rootRef.current;

      if (rootElement && target && !rootElement.contains(target)) {
        closeDropdowns();
      }
    };

    if (isPickerVisible) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isPickerVisible, closeDropdowns]);

  const displayedYear = currentMonth.getFullYear() + yearPageOffset * yearsPerPage;

  return (
    <div ref={rootRef} className="relative inline-block">
      <DayPicker
        month={currentMonth}
        onMonthChange={handleMonthChange}
        showOutsideDays={showOutsideDays}
        className={cn('w-fit p-2', className)}
        classNames={Object.fromEntries(
          Object.entries(calendarClassNames).map(([key, value]) => [
            key,
            cn(value, classNames?.[key as keyof typeof classNames]),
          ]),
        )}
        components={{
          MonthCaption: ({ calendarMonth }) => (
            <CalendarMonthCaption
              calendarMonth={calendarMonth}
              onPrevYear={onPrevYear}
              onPrevMonth={onPrevMonth}
              onNextMonth={onNextMonth}
              onNextYear={onNextYear}
              onMonthTriggerClick={toggleMonthPicker}
              onYearTriggerClick={toggleYearPicker}
              isPickerVisible={isPickerVisible}
            />
          ),
          ...components,
        }}
        footer={footer && <CalendarFooter footer={footer} />}
        {...props}
      />

      {/* TODO: Replace with Popover component for proper a11y, keyboard navigation and focus lock*/}
      {isMonthPickerVisible && (
        <CalendarMonthGrid
          selectedMonth={currentMonth.getMonth()}
          onMonthSelect={(m) => {
            const next = new Date(currentMonth);
            next.setMonth(m);
            handleMonthChange(next);
            setIsMonthPickerVisible(false);
            onMonthSelect?.(m);
          }}
        />
      )}

      {isYearPickerVisible && (
        <CalendarYearGrid
          displayedYear={displayedYear}
          yearsPerPage={yearsPerPage}
          selectedYear={currentMonth.getFullYear()}
          onYearSelect={(y) => {
            const next = new Date(currentMonth);
            next.setFullYear(y);
            handleMonthChange(next);
            setIsYearPickerVisible(false);
            setYearPageOffset(0);
            onYearSelect?.(y);
          }}
          onPrevPage={() => setYearPageOffset((prev) => prev - 1)}
          onNextPage={() => setYearPageOffset((prev) => prev + 1)}
        />
      )}
    </div>
  );
};
Calendar.displayName = 'Calendar';

export { Calendar };
