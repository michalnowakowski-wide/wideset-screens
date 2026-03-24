import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

import {
  buttonClassNames,
  buttonSizeVariants,
  sharedButtonCompoundVariants,
  sharedButtonDefaultVariants,
  sharedButtonVariants,
} from './Button.variants';

const removePaddingClasses = (classes: string): string => classes.replace(/\b(?:px|py)-\d+\b/g, '');

export const iconButtonVariants = cva(cn(buttonClassNames, 'px-0'), {
  variants: {
    ...sharedButtonVariants,
    size: {
      xs: cn(removePaddingClasses(buttonSizeVariants.xs), 'h-forms-xs w-forms-xs'),
      sm: cn(removePaddingClasses(buttonSizeVariants.sm), 'h-forms-sm w-forms-sm'),
      md: cn(removePaddingClasses(buttonSizeVariants.md), 'h-forms-md w-forms-md'),
      lg: cn(removePaddingClasses(buttonSizeVariants.lg), 'h-forms-lg w-forms-lg'),
    },
  },
  compoundVariants: sharedButtonCompoundVariants,
  defaultVariants: sharedButtonDefaultVariants,
});
