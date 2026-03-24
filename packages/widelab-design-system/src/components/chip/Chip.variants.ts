import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const chipVariants = cva(
  cn(
    'group inline-flex cursor-pointer items-center border border-transparent data-disabled:pointer-events-none data-disabled:cursor-default',
    'focus-visible:wds-focus-visible focus-visible:outline-dynamic-primary-default',
  ),
  {
    variants: {
      variant: {
        primary: '',
        secondary: '',
      },
      preset: {
        filled: '',
        border: '',
      },
      size: {
        sm: 'rounded-control-md typography-caption-strong-md h-12 gap-2 px-3 py-2',
        md: 'rounded-control-md typography-label-strong-sm h-14 gap-3 px-4 py-2',
        lg: 'rounded-control-lg typography-label-strong-sm h-16 gap-3 px-6 py-4',
      },
    },
    compoundVariants: [
      {
        variant: 'primary',
        preset: 'filled',
        className:
          'bg-dynamic-primary-default hover:bg-dynamic-primary-hover active:bg-dynamic-primary-pressed data-disabled:bg-dynamic-primary-disabled text-dynamic-on-primary-default data-disabled:text-dynamic-on-primary-disabled',
      },
      {
        variant: 'primary',
        preset: 'border',
        className:
          'text-dynamic-primary-default hover:text-dynamic-primary-hover active:text-dynamic-primary-pressed bg-static-highlight-base border-dynamic-primary-default hover:border-dynamic-primary-hover active:border-dynamic-primary-pressed data-disabled:border-dynamic-primary-disabled data-disabled:text-dynamic-primary-disabled',
      },
      {
        variant: 'secondary',
        preset: 'filled',
        className:
          'bg-dynamic-secondary-alpha-strong-default hover:bg-dynamic-secondary-alpha-strong-hover active:bg-dynamic-secondary-alpha-strong-pressed data-disabled:bg-dynamic-secondary-alpha-strong-disabled text-dynamic-on-secondary-default data-disabled:text-dynamic-on-secondary-disabled',
      },
      {
        variant: 'secondary',
        preset: 'border',
        className:
          'text-dynamic-secondary-default hover:text-dynamic-secondary-hover active:text-dynamic-secondary-pressed bg-static-highlight-base border-dynamic-secondary-default hover:border-dynamic-secondary-hover active:border-dynamic-secondary-pressed data-disabled:border-dynamic-secondary-disabled data-disabled:text-dynamic-on-secondary-disabled',
      },
    ],
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export const chipIconVariants = cva('', {
  variants: {
    variant: {
      primary: '',
      secondary: '',
    },
    preset: {
      filled: '',
      border: '',
    },
    size: {
      sm: 'size-7',
      md: 'size-8',
      lg: 'size-9',
    },
  },
  compoundVariants: [
    {
      variant: 'primary',
      preset: 'filled',
      className:
        'text-dynamic-on-primary-default group-data-disabled:text-dynamic-on-primary-disabled',
    },
    {
      variant: 'primary',
      preset: 'border',
      className: 'text-dynamic-primary-default group-data-disabled:text-dynamic-primary-disabled',
    },
    {
      variant: 'secondary',
      preset: 'filled',
      className:
        'text-dynamic-on-secondary-default group-data-disabled:text-dynamic-on-secondary-disabled',
    },
    {
      variant: 'secondary',
      preset: 'border',
      className:
        'text-dynamic-secondary-default group-data-disabled:text-dynamic-on-secondary-disabled',
    },
  ],
  defaultVariants: {
    variant: 'primary',
    preset: 'filled',
    size: 'md',
  },
});
