import { cva } from 'class-variance-authority';

export const formFieldVariants = cva('flex', {
  variants: {
    variant: {
      vertical: 'flex-col gap-1.5',
      horizontal: 'flex-row items-start gap-5',
    },
  },
  defaultVariants: {
    variant: 'vertical',
  },
});

export const formFieldLabelVariants = cva('', {
  variants: {
    variant: {
      vertical: '',
      horizontal: 'flex w-full max-w-40 shrink-0 flex-col gap-5',
    },
  },
  defaultVariants: {
    variant: 'vertical',
  },
});

export const formFieldContentVariants = cva('flex flex-col gap-1.5', {
  variants: {
    variant: {
      vertical: '',
      horizontal: 'min-w-0 flex-1',
    },
  },
  defaultVariants: {
    variant: 'vertical',
  },
});
