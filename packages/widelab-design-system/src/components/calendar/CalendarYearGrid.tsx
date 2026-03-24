import { IconButton } from 'src/components/button/IconButton';
import { IconArrowLeft, IconArrowRight } from 'src/icons';
import { cn } from 'src/lib/utils';

import { CalendarYearGridProps } from './Calendar.types';
import { calendarGridCellClassName, calendarGridCellSelectedClassName } from './Calendar.variants';

const getYearsPage = (displayedYear: number, yearsPerPage: number): number[] => {
  const startYear = displayedYear - (displayedYear % yearsPerPage);

  return Array.from({ length: yearsPerPage }, (_, i) => startYear + i);
};

const CalendarYearGrid = ({
  displayedYear,
  selectedYear,
  yearsPerPage = 16,
  onYearSelect,
  onPrevPage,
  onNextPage,
}: CalendarYearGridProps) => {
  const years = getYearsPage(displayedYear, yearsPerPage);

  return (
    <div
      className="calendar-dropdown bg-static-overlay rounded-container-md absolute inset-x-0 top-18 z-50 p-2 shadow-xl"
      role="listbox"
      aria-label="Year selection"
    >
      <div className="flex h-14 items-center gap-2">
        <IconButton
          icon={IconArrowLeft}
          preset="ghost"
          variant="secondary"
          size="md"
          aria-label="Previous years"
          onClick={onPrevPage}
          data-testid="prev-year-button"
        />
        <div className="text-static-strong typography-label-strong-sm flex grow items-center justify-center text-center">
          Select year
        </div>
        <IconButton
          icon={IconArrowRight}
          preset="ghost"
          variant="secondary"
          size="md"
          aria-label="Next years"
          onClick={onNextPage}
          data-testid="next-year-button"
        />
      </div>
      <div className="grid grid-cols-4 gap-1">
        {years.map((year) => {
          const isSelected = selectedYear === year;

          return (
            <button
              key={year}
              role="option"
              type="button"
              aria-selected={isSelected}
              onClick={() => onYearSelect?.(year)}
              className={cn(
                calendarGridCellClassName,
                isSelected && calendarGridCellSelectedClassName,
              )}
            >
              {year}
            </button>
          );
        })}
      </div>
    </div>
  );
};

CalendarYearGrid.displayName = 'CalendarYearGrid';

export { CalendarYearGrid };
