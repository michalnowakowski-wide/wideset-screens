import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const dividerLineVariants = cva(cn('min-w-14 flex-1 shrink-0'), {
  variants: {
    style: {
      solid: 'border-solid',
      dashed: 'border-dashed',
    },
    weight: {
      subtle: 'border-static-subtle',
      base: 'border-static-base',
      strong: 'border-static-strong',
    },
    emphasis: {
      thin: 'border-b-1',
      default: 'border-b-2',
      bold: 'border-b-4',
    },
  },
  defaultVariants: {
    style: 'solid',
    weight: 'base',
    emphasis: 'default',
  },
});

export const dividerTextVariants = cva(
  cn(
    'typography-caption-strong-md text-static-subtle min-w-0 shrink overflow-hidden text-ellipsis whitespace-nowrap',
  ),
  {
    variants: {
      textAlign: {
        left: 'text-left',
        center: 'text-center',
        right: 'text-right',
      },
    },
    defaultVariants: {
      textAlign: 'center',
    },
  },
);
