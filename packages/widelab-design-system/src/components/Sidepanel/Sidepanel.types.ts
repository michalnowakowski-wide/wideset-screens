import type * as SidepanelPrimitive from '@radix-ui/react-dialog';
import type { VariantProps } from 'class-variance-authority';
import type { ComponentPropsWithoutRef } from 'react';

import { sidepanelPanelVariants } from './Sidepanel.variants';

export type SidepanelPanelProps = ComponentPropsWithoutRef<typeof SidepanelPrimitive.Content> &
  VariantProps<typeof sidepanelPanelVariants>;

export type SidepanelContentProps = React.HTMLAttributes<HTMLDivElement> & {
  wrapperClassName?: string;
};
