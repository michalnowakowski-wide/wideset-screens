import { cn } from 'src/lib/utils';

export const calendarClassNames = {
  chevron: 'hidden',
  months: 'flex flex-row space-x-4 space-y-0',
  month_caption: 'flex justify-center items-center relative h-12',
  weekdays: 'h-14',
  weekday: 'typography-caption-md text-static-subtle text-center w-10 h-8 p-0',
  month_grid: 'w-full border-collapse space-y-1',
  hidden: '[visibility:hidden!important]',
  day: 'h-16 w-16 p-0 text-center',
  day_button: cn(
    'flex h-full w-full items-center justify-center rounded-full',
    'bg-dynamic-secondary-opacity-empty-default text-static-subtle typography-number-md',
    'hover:bg-dynamic-secondary-alpha-hover active:bg-dynamic-secondary-alpha-pressed',
    'disabled:opacity-50 disabled:hover:bg-transparent disabled:active:bg-transparent',
    'focus-visible:wds-focus-visible focus-visible:outline-dynamic-primary-default',
  ),
  range_start: cn(
    'relative',
    'before:bg-dynamic-primary-alpha-strong-default before:absolute before:inset-y-0 before:right-0 before:left-1/2',
    '[&>button]:relative [&>button]:z-10',
  ),
  range_end: cn(
    'relative',
    'before:bg-dynamic-primary-alpha-strong-default before:absolute before:inset-y-0 before:right-1/2 before:left-0',
    '[&>button]:relative [&>button]:z-10',
  ),
  range_middle: cn(
    'range-middle bg-dynamic-primary-alpha-strong-default rounded-none',
    '[&>button]:text-dynamic-primary-default',
  ),
  selected: cn(
    '[&:not(.range-middle)>button]:bg-dynamic-primary-default',
    '[&:not(.range-middle)>button]:text-dynamic-on-primary-default',
    '[&:not(.range-middle)>button]:typography-number-strong-md',
    '[&:not(.range-middle)>button]:hover:bg-dynamic-primary-hover',
    '[&:not(.range-middle)>button]:hover:text-dynamic-on-primary-hover',
    '[&:not(.range-middle)>button]:active:bg-dynamic-primary-pressed',
    '[&:not(.range-middle)>button]:active:text-dynamic-on-primary-pressed',
  ),
  today: cn(
    '[&>button]:border-dynamic-primary-default [&>button]:border',
    '[&>button]:text-dynamic-primary-default [&>button]:rounded-full',
    '[&>button]:hover:bg-dynamic-primary-alpha-hover [&>button]:active:bg-dynamic-primary-alpha-pressed [&>button]:hover:text-dynamic-primary-hover [&>button]:active:text-dynamic-primary-pressed',
  ),
  disabled: 'text-dynamic-text-secondary-disabled',
};

export const calendarFooterClassName =
  'text-static-subtle typography-caption-md mt-1 py-0.5 text-center';

export const calendarGridCellClassName = cn(
  'typography-body-md rounded-control-lg flex h-16 items-center justify-center',
  'text-static-subtle',
  'hover:bg-dynamic-secondary-alpha-hover active:bg-dynamic-secondary-alpha-pressed hover:text-dynamic-secondary-hover',
  'active:text-dynamic-secondary-pressed',
  'focus-visible:wds-focus-visible focus-visible:outline-dynamic-primary-default',
);

export const calendarGridCellSelectedClassName = cn(
  'border-dynamic-primary-default text-dynamic-primary-default border',
  'hover:bg-dynamic-primary-alpha-hover active:bg-dynamic-primary-alpha-pressed hover:text-dynamic-primary-hover active:text-dynamic-primary-pressed',
);
