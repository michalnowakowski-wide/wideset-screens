import { cva } from 'class-variance-authority';

export const thumbnailVariants = cva(
  'bg-dynamic-secondary-default flex items-center justify-center overflow-hidden',
  {
    variants: {
      size: {
        xs: 'rounded-control-sm size-9',
        sm: 'rounded-control-md size-11',
        md: 'rounded-control-md size-12',
        lg: 'rounded-control-lg size-14',
        xl: 'rounded-control-lg size-16',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const thumbnailIconVariants = cva('', {
  variants: {
    size: {
      xs: 'size-7',
      sm: 'size-7',
      md: 'size-9',
      lg: 'size-11',
      xl: 'size-12',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
