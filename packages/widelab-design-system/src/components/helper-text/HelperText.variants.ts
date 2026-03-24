import { cva } from 'class-variance-authority';

export const helperTextVariants = cva('typography-body-sm flex items-center gap-3', {
  variants: {
    state: {
      default: 'text-static-subtle',
      error: 'text-semantic-negative',
      warning: 'text-semantic-notice',
      success: 'text-semantic-positive',
    },
  },
  defaultVariants: {
    state: 'default',
  },
});

export const helperTextIconVariants = cva('h-control-sm w-control-sm', {
  variants: {
    state: {
      error: 'text-semantic-negative',
      warning: 'text-semantic-notice',
      success: 'text-semantic-positive',
    },
  },
});
