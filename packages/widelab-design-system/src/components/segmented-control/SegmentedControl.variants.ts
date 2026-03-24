import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const segmentedControlIconVariants = cva('mx-auto shrink-0', {
  variants: {
    size: {
      sm: 'size-9',
      md: 'size-9',
      lg: 'size-11',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const segmentedControlVariants = cva(cn('rounded-control-large bg-static-alpha-base p-2'), {
  variants: {
    variant: {
      regular: 'inline-flex',
      fullWidth: 'flex w-full',
    },
    size: {
      sm: 'h-forms-sm',
      md: 'h-forms-md',
      lg: 'h-forms-lg',
    },
  },
  defaultVariants: {
    variant: 'regular',
    size: 'md',
  },
});

export const segmentedControlItemVariants = cva(
  cn(
    'typography-label-strong-sm bg-dynamic-secondary-opacity-empty-default text-dynamic-secondary-default flex cursor-pointer items-center justify-center rounded-lg p-2',
    'focus-visible:wds-focus-visible outline-dynamic-primary-default hover:bg-dynamic-background-secondary-opacity-empty-hover active:bg-dynamic-secondary-opacity-empty-pressed disabled:text-dynamic-secondary-disabled data-[state=on]:bg-static-highlight-base focus-visible:outline-offset-0 disabled:pointer-events-none data-[state=on]:shadow-md',
  ),
  {
    variants: {
      size: {
        sm: 'typography-label-strong-sm rounded-control-md min-w-13 px-7 py-3',
        md: 'typography-label-strong-sm rounded-control-md min-w-15 px-9 py-4',
        lg: 'typography-label-strong-md rounded-control-lg min-w-17 px-11 py-6',
      },
      variant: {
        regular: '',
        fullWidth: 'flex-1',
      },
    },
    defaultVariants: {
      size: 'md',
      variant: 'regular',
    },
  },
);
