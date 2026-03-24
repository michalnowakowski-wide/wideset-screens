import type * as PopoverPrimitive from '@radix-ui/react-popover';
import type { ComponentProps, ComponentPropsWithoutRef, HTMLAttributes } from 'react';

export type PopupPortalProps = ComponentProps<typeof PopoverPrimitive.Portal>;

export type PopupContainerProps = ComponentPropsWithoutRef<typeof PopoverPrimitive.Content> & {
  persistent?: boolean;
  portalContainer?: PopupPortalProps['container'];
};

export type PopupHeaderProps = HTMLAttributes<HTMLDivElement>;

export type PopupTitleProps = HTMLAttributes<HTMLHeadingElement>;

export type PopupDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export type PopupContentProps = HTMLAttributes<HTMLDivElement> & {
  contentClassName?: string;
  hasBorder?: boolean;
};

export type PopupFooterProps = HTMLAttributes<HTMLDivElement> & {
  variant?: 'default' | 'extension';
};
