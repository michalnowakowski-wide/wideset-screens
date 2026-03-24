import { VariantProps } from 'class-variance-authority';
import { HTMLAttributes } from 'react';

import { helperTextVariants } from './HelperText.variants';

export type HelperTextProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof helperTextVariants> & {
    showIcon?: boolean;
  };
