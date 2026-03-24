import { VariantProps } from 'class-variance-authority';
import { HTMLAttributes } from 'react';

import { dividerLineVariants, dividerTextVariants } from './Divider.variants';

export type DividerProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof dividerLineVariants> &
  Omit<VariantProps<typeof dividerTextVariants>, 'textAlign'> & {
    text?: string;
    textAlign?: 'left' | 'center' | 'right';
  };
