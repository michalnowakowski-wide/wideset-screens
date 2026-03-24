import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const checkboxVariants = cva(
  cn(
    'group relative flex border',
    'disabled:wds-disabled focus-visible:wds-focus-visible transition-colors duration-75',
    'radix-state-unchecked:disabled:border-dynamic-secondary-disabled radix-state-unchecked:disabled:bg-static-alpha-subtle',
    'radix-state-checked:disabled:border-none radix-state-checked:disabled:bg-dynamic-primary-disabled',
    'radix-state-indeterminate:disabled:border-none radix-state-indeterminate:disabled:bg-dynamic-primary-disabled',
  ),
  {
    variants: {
      size: {
        sm: 'w-control-sm h-control-sm rounded-control-sm',
        lg: 'w-control-md h-control-md rounded-control-md',
      },
      variant: {
        primary: cn(
          'outline-dynamic-primary-default',
          'disabled:text-dynamic-on-primary-disabled',
          'focus-visible:bg-static-highlight-base',

          'radix-state-unchecked:border-dynamic-secondary-default',
          'radix-state-unchecked:bg-static-highlight-base',
          'radix-state-unchecked:hover:border-dynamic-secondary-hover',
          'radix-state-unchecked:active:border-dynamic-secondary-pressed',

          'radix-state-checked:border-none',
          'radix-state-checked:bg-dynamic-primary-default',
          'radix-state-checked:hover:bg-dynamic-primary-hover',
          'radix-state-checked:hover:text-dynamic-on-primary-hover',
          'radix-state-checked:active:bg-dynamic-primary-pressed',
          'radix-state-checked:active:text-dynamic-on-primary-pressed',

          'radix-state-indeterminate:border-none',
          'radix-state-indeterminate:bg-dynamic-primary-default',
          'radix-state-indeterminate:hover:bg-dynamic-primary-hover',
          'radix-state-indeterminate:hover:text-dynamic-on-primary-hover',
          'radix-state-indeterminate:active:bg-dynamic-primary-pressed',
          'radix-state-indeterminate:active:text-dynamic-on-primary-pressed',
        ),
        danger: cn(
          'outline-dynamic-danger-default',
          'disabled:text-dynamic-on-danger-disabled',
          'focus-visible:bg-static-highlight-base',

          'radix-state-unchecked:border-dynamic-danger-strong-default',
          'radix-state-unchecked:bg-static-highlight-base',
          'radix-state-unchecked:hover:border-dynamic-danger-strong-hover',
          'radix-state-unchecked:active:border-dynamic-danger-strong-pressed',

          'radix-state-checked:border-none',
          'radix-state-checked:bg-dynamic-danger-default',
          'radix-state-checked:text-dynamic-on-danger-default',
          'radix-state-checked:hover:bg-dynamic-danger-hover',
          'radix-state-checked:hover:text-dynamic-on-danger-hover',
          'radix-state-checked:active:bg-dynamic-danger-pressed',
          'radix-state-checked:active:text-dynamic-on-danger-pressed',

          'radix-state-indeterminate:border-none',
          'radix-state-indeterminate:bg-dynamic-danger-default',
          'radix-state-indeterminate:text-dynamic-on-danger-default',
          'radix-state-indeterminate:hover:bg-dynamic-danger-hover',
          'radix-state-indeterminate:hover:text-dynamic-on-danger-hover',
          'radix-state-indeterminate:active:bg-dynamic-danger-pressed',
          'radix-state-indeterminate:active:text-dynamic-on-danger-pressed',
        ),
      },
    },
    defaultVariants: {
      size: 'lg',
      variant: 'primary',
    },
  },
);

export const checkboxCheckedIndicatorVariants = cva(
  'group-radix-state-indeterminate:hidden group-radix-state-unchecked:hidden',
  {
    variants: {
      variant: {
        primary: cn(
          'text-dynamic-on-primary-default',
          'group-disabled:text-dynamic-on-primary-disabled',
        ),
        danger: cn(
          'text-dynamic-on-danger-default',
          'group-disabled:text-dynamic-on-danger-disabled',
        ),
      },
    },
  },
);

export const checkboxIndeterminateIndicatorVariants = cva(
  'group-radix-state-checked:hidden group-radix-state-unchecked:hidden h-[2px]',
  {
    variants: {
      variant: {
        primary: cn(
          'bg-(--dynamic-text-on-primary-default)',
          'group-disabled:bg-(--dynamic-text-on-primary-disabled)',
        ),
        danger: cn(
          'bg-(--dynamic-text-on-danger-default)',
          'group-disabled:bg-(--dynamic-text-on-danger-disabled)',
        ),
      },
      size: {
        sm: 'w-[9px]',
        lg: 'w-[10px]',
      },
    },
  },
);
