import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

import { buttonClassNames } from './Button.variants';

export const linkButtonVariants = cva(
  cn(
    buttonClassNames,
    'rounded-control-md focus-visible:wds-focus h-auto underline underline-offset-2 focus-visible:no-underline [&[aria-disabled="true"]]:pointer-events-none [&[aria-disabled="true"]]:cursor-default [&[aria-disabled="true"]]:no-underline',
  ),
  {
    variants: {
      variant: {
        primary: cn(
          'text-dynamic-primary-default outline-dynamic-primary-default',
          'hover:text-dynamic-primary-hover',
          'active:text-dynamic-primary-pressed',
          '[&[aria-disabled="true"]]:text-dynamic-primary-disabled',
        ),
        secondary: cn(
          'text-dynamic-secondary-default outline-dynamic-primary-default',
          'hover:text-dynamic-secondary-hover',
          'active:text-dynamic-secondary-pressed',
          '[&[aria-disabled="true"]]:text-dynamic-secondary-disabled',
        ),
        danger: cn(
          'text-dynamic-danger-default outline-dynamic-danger-default',
          'hover:text-dynamic-danger-hover',
          'active:text-dynamic-danger-pressed',
          '[&[aria-disabled="true"]]:text-dynamic-danger-disabled',
        ),
        success: cn(
          'text-dynamic-success-default outline-dynamic-success-default',
          'hover:text-dynamic-success-hover',
          'active:text-dynamic-success-pressed',
          '[&[aria-disabled="true"]]:text-dynamic-success-disabled',
        ),
        inverse: cn(
          'text-dynamic-inverse-default outline-dynamic-primary-default',
          'hover:text-dynamic-inverse-hover',
          'active:text-dynamic-inverse-pressed',
          '[&[aria-disabled="true"]]:text-dynamic-inverse-disabled',
        ),
      },
      size: {
        sm: 'typography-label-strong-sm px-6 py-3',
        lg: 'typography-label-strong-md px-9 py-4',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'sm',
    },
  },
);
