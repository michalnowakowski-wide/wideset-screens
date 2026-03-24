import { cn } from 'src/lib/utils';

import { CalendarMonthGridProps } from './Calendar.types';
import { calendarGridCellClassName, calendarGridCellSelectedClassName } from './Calendar.variants';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const CalendarMonthGrid = ({ selectedMonth, onMonthSelect }: CalendarMonthGridProps) => {
  return (
    <div
      className="calendar-dropdown bg-static-overlay rounded-container-md absolute inset-x-0 top-18 z-50 p-2 shadow-xl"
      role="listbox"
      aria-label="Month selection"
    >
      <div className="text-static-strong typography-label-strong-sm flex h-14 items-center justify-center text-center">
        Select month
      </div>
      <div className="grid grid-cols-3 gap-1">
        {MONTHS.map((month, index) => {
          const isSelected = selectedMonth === index;

          return (
            <button
              key={month}
              role="option"
              type="button"
              aria-selected={isSelected}
              onClick={() => onMonthSelect?.(index)}
              className={cn(
                calendarGridCellClassName,
                isSelected && calendarGridCellSelectedClassName,
              )}
            >
              {month}
            </button>
          );
        })}
      </div>
    </div>
  );
};

CalendarMonthGrid.displayName = 'CalendarMonthGrid';

export { CalendarMonthGrid };
