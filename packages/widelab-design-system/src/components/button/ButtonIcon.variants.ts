import { cva } from 'class-variance-authority';

export const buttonIconVariants = cva('shrink-0', {
  variants: {
    size: {
      xs: 'h-9 w-9',
      sm: 'h-9 w-9',
      md: 'h-11 w-11',
      lg: 'h-11 w-11',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
