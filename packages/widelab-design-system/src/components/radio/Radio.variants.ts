import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const radioVariants = cva(
  cn(
    'group relative box-border flex border',
    'disabled:wds-disabled focus-visible:wds-focus-visible focus-visible:bg-static-highlight-base transition-colors duration-75',
    'radix-state-checked:border-2',
    'radix-state-checked:disabled:bg-dynamic-secondary-alpha-disabled',
    'radix-state-checked:disabled:border-dynamic-secondary-disabled',
  ),
  {
    variants: {
      size: {
        sm: 'w-control-sm h-control-sm rounded-full',
        lg: 'w-control-md h-control-md rounded-full',
      },
      variant: {
        primary: cn(
          'outline-dynamic-primary-default bg-static-highlight-base border-dynamic-secondary-default',

          'radix-state-unchecked:border-dynamic-secondary-default',
          'radix-state-unchecked:hover:border-dynamic-secondary-hover',
          'radix-state-unchecked:active:border-dynamic-secondary-pressed',
          'radix-state-unchecked:disabled:bg-dynamic-secondary-alpha-default',
          'radix-state-unchecked:disabled:border-dynamic-secondary-disabled',

          'radix-state-checked:border-dynamic-primary-strong-default',
          'radix-state-checked:bg-dynamic-secondary-alpha-default',
          'radix-state-checked:hover:bg-dynamic-primary-alpha-hover',
          'radix-state-checked:hover:border-dynamic-primary-strong-hover',
          'radix-state-checked:active:bg-dynamic-primary-alpha-pressed',
          'radix-state-checked:active:border-dynamic-primary-strong-pressed',
        ),
        danger: cn(
          'outline-dynamic-danger-default bg-static-highlight-base border-dynamic-danger-strong-default',

          'radix-state-unchecked:border-dynamic-danger-strong-default',
          'radix-state-unchecked:hover:border-dynamic-danger-strong-hover',
          'radix-state-unchecked:active:border-dynamic-danger-strong-pressed',
          'radix-state-unchecked:disabled:bg-dynamic-secondary-alpha-default',
          'radix-state-unchecked:disabled:border-dynamic-secondary-disabled',

          'radix-state-checked:bg-dynamic-danger-alpha-default',
          'radix-state-checked:hover:bg-dynamic-danger-alpha-hover',
          'radix-state-checked:hover:border-dynamic-danger-strong-hover',
          'radix-state-checked:active:bg-dynamic-danger-alpha-pressed',
          'radix-state-checked:active:border-dynamic-danger-strong-pressed',
        ),
      },
    },
    defaultVariants: {
      size: 'lg',
      variant: 'primary',
    },
  },
);

export const radioIndicatorVariants = cva(
  cn(
    'rounded-full',
    'group-radix-state-unchecked:hidden group-disabled:bg-dynamic-primary-disabled',
  ),
  {
    variants: {
      variant: {
        primary: cn(
          'bg-dynamic-primary-default',
          'group-hover:bg-dynamic-primary-hover',
          'group-active:bg-dynamic-primary-pressed',
        ),
        danger: cn(
          'bg-dynamic-danger-default',
          'group-hover:bg-dynamic-danger-hover',
          'group-active:bg-dynamic-danger-pressed',
        ),
      },
      size: {
        sm: 'h-[8px] w-[8px]',
        lg: 'h-[10px] w-[10px]',
      },
    },
  },
);
