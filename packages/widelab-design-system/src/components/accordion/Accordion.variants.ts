import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const accordionTriggerVariants = cva(
  cn(
    'bg-dynamic-secondary-alpha-default box-border flex w-full py-8 text-left outline-hidden',
    'group/trigger text-static-strong typography-label-strong-sm',
    'radix-disabled:text-static-subtle',
  ),
  {
    variants: {
      contained: {
        true: 'radix-disabled:pointer-events-none px-9',
        false: 'radix-disabled:hover:no-underline hover:underline',
      },
    },
    defaultVariants: {
      contained: false,
    },
  },
);
