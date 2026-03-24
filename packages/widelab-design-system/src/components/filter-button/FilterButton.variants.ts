import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const filterButtonTriggerVariants = cva(
  cn(
    'rounded-control-large text-static-base border-dynamic-secondary-default bg-static-base placeholder:text-static-subtle hover:border-dynamic-secondary-hover outline-dynamic-primary-default/20 relative flex max-w-full items-center gap-3 overflow-hidden border text-nowrap',
    'focus-visible:border-dynamic-primary-default focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:select-none',
    '[&_svg]:size-9 [&_svg]:shrink-0',
  ),
  {
    variants: {
      size: {
        sm: 'typography-label-sm h-forms-sm pr-5 pl-6',
        md: 'typography-label-sm h-forms-md pr-7 pl-8 [&_svg]:ml-3',
        lg: 'typography-label-md h-forms-lg pr-9 pl-10 [&_svg]:ml-5',
      },
      selected: {
        true: 'border-dynamic-primary-default hover:border-dynamic-primary-elevated-hover',
      },
      disabled: {
        true: 'text-dynamic-primary-disabled placeholder:text-dynamic-primary-disabled border-dynamic-primary-disabled pointer-events-none',
      },
    },
    defaultVariants: {
      size: 'sm',
      disabled: false,
      selected: false,
    },
  },
);
