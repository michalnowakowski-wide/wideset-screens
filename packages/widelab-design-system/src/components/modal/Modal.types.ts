import type * as ModalPrimitive from '@radix-ui/react-dialog';
import type { VariantProps } from 'class-variance-authority';
import type { ComponentPropsWithoutRef, HTMLAttributes } from 'react';

import { modalContainerVariants } from './Modal.variants';

export type ModalContainerProps = ComponentPropsWithoutRef<typeof ModalPrimitive.Content> &
  VariantProps<typeof modalContainerVariants> & {
    restrictMaxHeight?: boolean;
    persistent?: boolean;
    autoFocusOnOpen?: boolean;
  };

export type ModalContentProps = HTMLAttributes<HTMLDivElement> & {
  contentClassName?: string;
};

export type ModalFooterProps = HTMLAttributes<HTMLDivElement> & {
  variant?: 'default' | 'extension';
};
