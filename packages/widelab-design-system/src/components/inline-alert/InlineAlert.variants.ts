import { cva } from 'class-variance-authority';

export const inlineAlertVariants = cva('rounded-container-md flex gap-7 p-9', {
  variants: {
    variant: {
      error: 'bg-semantic-negative text-semantic-on-subtle-negative',
      warning: 'bg-semantic-notice text-semantic-on-subtle-notice',
      success: 'bg-semantic-positive text-semantic-on-subtle-positive',
      info: 'bg-semantic-info text-semantic-on-subtle-info',
    },
    orientation: {
      horizontal: 'flex-row',
      vertical: 'flex-col',
    },
  },
  defaultVariants: {
    variant: 'info',
    orientation: 'horizontal',
  },
});

export const inlineAlertIconVariants = cva('size-11 shrink-0', {
  variants: {
    variant: {
      error: 'text-semantic-negative',
      warning: 'text-semantic-notice',
      success: 'text-semantic-positive',
      info: 'text-semantic-info',
    },
  },
});

export const inlineAlertCloseButtonVariants = cva('', {
  variants: {
    variant: {
      error: 'text-semantic-on-subtle-negative',
      warning: 'text-semantic-on-subtle-notice',
      success: 'text-semantic-on-subtle-positive',
      info: 'text-semantic-on-subtle-info',
    },
  },
});
