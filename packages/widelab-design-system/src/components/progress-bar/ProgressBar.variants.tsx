import { cva } from 'class-variance-authority';

export const progressBarIndicatorVariants = cva('size-full flex-1 rounded-full transition-all', {
  variants: {
    variant: {
      default: 'bg-dynamic-primary-default',
      success: 'bg-sentiment-border-positive',
      error: 'bg-sentiment-border-negative',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const progressBarCircleIconVariants = cva('size-11', {
  variants: {
    variant: {
      success: 'text-sentiment-border-positive',
      error: 'text-sentiment-border-negative',
    },
  },
});
