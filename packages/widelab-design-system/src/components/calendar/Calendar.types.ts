import { CalendarMonth, DayPickerProps } from 'react-day-picker';

export type CalendarProps = DayPickerProps & {
  yearsPerPage?: number;
  onMonthSelect?: (month: number) => void;
  onYearSelect?: (year: number) => void;
};

export type CalendarMonthCaptionProps = {
  calendarMonth: CalendarMonth;
  onPrevYear: () => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onNextYear: () => void;
  onMonthTriggerClick: () => void;
  onYearTriggerClick: () => void;
  isPickerVisible: boolean;
};

export type CalendarMonthGridProps = {
  selectedMonth?: number;
  onMonthSelect?: (month: number) => void;
};

export type CalendarYearGridProps = {
  displayedYear: number;
  selectedYear?: number;
  yearsPerPage?: number;
  onYearSelect?: (year: number) => void;
  onPrevPage: () => void;
  onNextPage: () => void;
};

export type CalendarFooterProps = {
  footer: React.ReactNode;
};
