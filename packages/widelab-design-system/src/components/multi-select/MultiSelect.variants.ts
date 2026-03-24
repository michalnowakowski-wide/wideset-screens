import { cva } from 'class-variance-authority';

export const multiSelectTriggerVariants = cva('', {
  variants: {
    size: {
      sm: 'h-14 py-3 pl-3',
      md: 'h-16 py-5 pl-5',
      lg: 'h-18 py-5 pl-5',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
