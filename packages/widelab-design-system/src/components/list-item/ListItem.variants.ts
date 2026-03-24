import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const listItemVariants = cva(
  cn(
    'rounded-control-medium typography-label-strong-sm flex cursor-pointer flex-row items-center justify-between gap-5 px-5 py-3 focus:outline-none',
    'aria-disabled:cursor-default aria-disabled:bg-none aria-disabled:select-none',
  ),
  {
    variants: {
      variant: {
        primary: cn(
          'bg-dynamic-secondary-alpha-default text-dynamic-secondary-default',
          'hover:not-aria-disabled:bg-dynamic-secondary-alpha-hover hover:not-aria-disabled:text-dynamic-secondary-hover',
          'active:not-aria-disabled:bg-dynamic-secondary-alpha-pressed active:not-aria-disabled:text-dynamic-secondary-pressed',
          'focus:not-aria-disabled:bg-dynamic-secondary-alpha-hover focus:not-aria-disabled:text-dynamic-secondary-default',
          'data-[state=checked]:not-aria-disabled:bg-dynamic-primary-alpha-strong-default',
          'aria-disabled:text-dynamic-secondary-disabled',
        ),
        danger: cn(
          'bg-dynamic-danger-alpha-default text-dynamic-danger-default',
          'hover:not-aria-disabled:bg-dynamic-danger-alpha-hover hover:not-aria-disabled:text-dynamic-danger-hover',
          'active:not-aria-disabled:bg-dynamic-danger-alpha-pressed active:not-aria-disabled:text-dynamic-danger-pressed',
          'focus:not-aria-disabled:bg-dynamic-background-danger-alpha-default focus:not-aria-disabled:text-dynamic-danger-default',
          'data-[state=checked]:not-aria-disabled:bg-dynamic-danger-alpha-strong-default data-[state=checked]:not-aria-disabled:text-dynamic-danger-default',
          'aria-disabled:text-dynamic-danger-disabled',
        ),
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

export const listItemDescriptionVariants = cva('typography-body-sm truncate', {
  variants: {
    variant: {
      primary: 'text-static-subtle',
      danger: 'text-dynamic-danger-default',
    },
    disabled: {
      true: 'text-dynamic-secondary-disabled',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'primary',
    disabled: false,
  },
});
