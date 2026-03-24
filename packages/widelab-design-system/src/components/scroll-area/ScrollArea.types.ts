import * as RadixScrollArea from '@radix-ui/react-scroll-area';
import { ComponentProps, ReactNode } from 'react';

export type ScrollAreaProps = Omit<ComponentProps<typeof RadixScrollArea.Root>, 'children'> & {
  children: ReactNode;
  orientation?: 'horizontal' | 'vertical';
  indicatorHidden?: boolean;
};
