import { format } from 'date-fns';
import { Button } from 'src/components/button/Button';
import { IconButton } from 'src/components/button/IconButton';
import {
  IconArrowLeft,
  IconArrowRight,
  IconDoubleArrowLeft,
  IconDoubleArrowRight,
} from 'src/icons';

import { CalendarMonthCaptionProps } from './Calendar.types';

const CalendarMonthCaption = ({
  calendarMonth,
  onPrevYear,
  onPrevMonth,
  onNextMonth,
  onNextYear,
  onMonthTriggerClick,
  onYearTriggerClick,
  isPickerVisible,
}: CalendarMonthCaptionProps) => {
  return (
    <div className="flex h-18 items-center gap-2">
      {!isPickerVisible && (
        <>
          <IconButton
            icon={IconDoubleArrowLeft}
            preset="ghost"
            variant="secondary"
            size="md"
            aria-label="Previous year"
            onClick={onPrevYear}
          />
          <IconButton
            icon={IconArrowLeft}
            preset="ghost"
            variant="secondary"
            size="md"
            aria-label="Previous month"
            onClick={onPrevMonth}
          />
        </>
      )}
      <div className="flex grow items-center justify-center gap-1">
        <Button
          preset="ghost"
          variant="secondary"
          size="sm"
          onClick={onMonthTriggerClick}
          data-dropdown-trigger
          aria-label="Select month"
        >
          {format(calendarMonth.date, 'MMM')}
        </Button>
        <Button
          preset="ghost"
          variant="secondary"
          size="sm"
          onClick={onYearTriggerClick}
          data-dropdown-trigger
          aria-label="Select year"
        >
          {format(calendarMonth.date, 'yyyy')}
        </Button>
      </div>
      {!isPickerVisible && (
        <>
          <IconButton
            icon={IconArrowRight}
            preset="ghost"
            variant="secondary"
            size="md"
            aria-label="Next month"
            onClick={onNextMonth}
          />
          <IconButton
            icon={IconDoubleArrowRight}
            preset="ghost"
            variant="secondary"
            size="md"
            aria-label="Next year"
            onClick={onNextYear}
          />
        </>
      )}
    </div>
  );
};

CalendarMonthCaption.displayName = 'CalendarMonthCaption';

export { CalendarMonthCaption };
