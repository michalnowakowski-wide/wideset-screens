import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

import {
  buttonClassNames,
  buttonSizeVariants,
  sharedButtonCompoundVariants,
  sharedButtonDefaultVariants,
  sharedButtonVariants,
} from './Button.variants';

export const splitButtonVariants = cva(cn(buttonClassNames, 'group'), {
  variants: {
    variant: sharedButtonVariants.variant,
    preset: {
      filled: '',
      border: 'border',
    },
    size: {
      xs: cn(buttonSizeVariants.xs, 'pr-[calc(var(--components-forms-xsmall)+var(--gap-4))]'),
      sm: cn(buttonSizeVariants.sm, 'pr-[calc(var(--components-forms-small)+var(--gap-6))]'),
      md: cn(buttonSizeVariants.md, 'pr-[calc(var(--components-forms-medium)+var(--gap-7))]'),
      lg: cn(buttonSizeVariants.lg, 'pr-[calc(var(--components-forms-large)+var(--gap-9))]'),
    },
  },
  compoundVariants: sharedButtonCompoundVariants.filter((variant) => variant.preset !== 'ghost'),
  defaultVariants: sharedButtonDefaultVariants,
});

export const splitButtonContentVariants = cva(
  'relative inline-flex min-w-0 items-center justify-center',
  {
    variants: {
      size: {
        xs: 'gap-2',
        sm: 'gap-2',
        md: 'gap-3',
        lg: 'gap-4',
      },
    },
  },
);

export const splitButtonIconWrapperVariants = cva(
  'absolute top-0 right-0 inline-flex items-center justify-center border-l',
  {
    variants: {
      variant: sharedButtonVariants.variant,
      preset: {
        filled: 'group-disabled:border-dynamic-primary-disabled',
        border: '',
      },
      size: {
        xs: 'h-forms-xs w-forms-xs',
        sm: 'h-forms-sm w-forms-sm',
        md: 'h-forms-md w-forms-md',
        lg: 'h-forms-lg w-forms-lg',
      },
    },
    compoundVariants: [
      {
        variant: 'primary',
        preset: 'filled',
        className: 'border-(--static-stroke-inverse-strong)',
      },
      {
        variant: 'secondary',
        preset: 'filled',
        className: 'border-(--static-text-inverse-base)',
      },
      {
        variant: 'danger',
        preset: 'filled',
        className: 'border-(--static-stroke-inverse-strong)',
      },
      {
        variant: 'success',
        preset: 'filled',
        className: 'border-(--static-stroke-inverse-strong)',
      },
      {
        variant: 'inverse',
        preset: 'filled',
        className: 'border-(--static-stroke-strong)',
      },
      {
        variant: 'primary',
        preset: 'border',
        className: cn(
          'border-dynamic-primary-default',
          'group-hover:border-dynamic-primary-hover',
          'group-focus-visible:border-dynamic-primary-default',
          'group-active:border-dynamic-primary-pressed',
          'group-disabled:border-dynamic-primary-disabled',
        ),
      },
      {
        variant: 'secondary',
        preset: 'border',
        className: cn(
          'border-dynamic-secondary-default',
          'group-hover:border-dynamic-secondary-hover',
          'group-focus-visible:border-dynamic-secondary-default',
          'group-active:border-dynamic-secondary-pressed',
          'group-disabled:border-dynamic-secondary-disabled',
        ),
      },
      {
        variant: 'danger',
        preset: 'border',
        className: cn(
          'border-dynamic-danger-default',
          'group-hover:border-dynamic-danger-hover',
          'group-focus-visible:border-dynamic-danger-default',
          'group-active:border-dynamic-danger-pressed',
          'group-disabled:border-dynamic-danger-disabled',
        ),
      },
      {
        variant: 'success',
        preset: 'border',
        className: cn(
          'border-dynamic-success-default',
          'group-hover:border-dynamic-success-hover',
          'group-focus-visible:border-dynamic-success-default',
          'group-active:border-dynamic-success-pressed',
          'group-disabled:border-dynamic-success-disabled',
        ),
      },
      {
        variant: 'inverse',
        preset: 'border',
        className: cn(
          'border-dynamic-inverse-default',
          'group-hover:border-dynamic-inverse-hover',
          'group-focus-visible:border-dynamic-inverse-default',
          'group-active:border-dynamic-inverse-pressed',
          'group-disabled:border-dynamic-inverse-disabled',
        ),
      },
    ],
    defaultVariants: sharedButtonDefaultVariants,
  },
);

export const splitButtonIconVariants = cva('', {
  variants: {
    size: {
      xs: 'h-8 w-8',
      sm: 'h-9 w-9',
      md: 'h-11 w-11',
      lg: 'h-11 w-11',
    },
  },
});
