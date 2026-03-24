import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { ComponentPropsWithoutRef, ReactNode } from 'react';

export type TooltipVariant = 'default' | 'inverse';

export type TooltipProps = ComponentPropsWithoutRef<typeof TooltipPrimitive.Root> & {
  children: ReactNode;
  variant?: TooltipVariant;
  arrow?: boolean;
  delayDuration?: number;
};

export type TooltipContentProps = ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>;

export type TooltipLabelProps = React.HTMLAttributes<HTMLSpanElement>;

export type TooltipDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;

export type TooltipArrowProps = ComponentPropsWithoutRef<typeof TooltipPrimitive.Arrow>;
