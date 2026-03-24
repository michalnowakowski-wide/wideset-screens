import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const switchVariants = cva(
  cn(
    'group focus-visible:wds-focus-visible focus-visible:outline-dynamic-primary-default relative cursor-pointer focus-visible:select-none disabled:pointer-events-none disabled:cursor-default',
    'rounded-full',
    'bg-dynamic-secondary-alpha-strong-default hover:bg-dynamic-secondary-alpha-strong-hover focus-visible:bg-dynamic-secondary-alpha-strong-default active:bg-dynamic-secondary-alpha-strong-pressed disabled:bg-dynamic-secondary-disabled',
    'radix-state-checked:disabled:bg-dynamic-primary-disabled radix-state-checked:bg-dynamic-primary-default radix-state-checked:hover:bg-dynamic-primary-hover radix-state-checked:active:bg-dynamic-primary-pressed',
  ),
  {
    variants: {
      size: {
        sm: 'h-control-sm w-control-xl',
        lg: 'h-control-md w-control-xxl',
      },
    },
    defaultVariants: {
      size: 'lg',
    },
  },
);

export const switchThumbVariants = cva(
  cn(
    'absolute top-1/2 left-0 shrink-0 -translate-y-1/2 transform rounded-full transition-transform',
    'shadow-static-interactive-elevation-md bg-(--dynamic-text-on-primary-default)',
    'group-disabled:bg-(--dynamic-text-on-primary-disabled) group-disabled:shadow-none',
  ),
  {
    variants: {
      size: {
        sm: cn(
          'h-control-xs w-control-xs translate-x-(--spacing-2)',
          'radix-state-checked:translate-x-[calc(100%+var(--spacing-2))]',
        ),
        lg: cn(
          'h-control-sm w-control-sm translate-x-(--spacing-2)',
          'radix-state-checked:translate-x-[calc(100%-var(--spacing-2))]',
        ),
      },
    },
    defaultVariants: {
      size: 'lg',
    },
  },
);
