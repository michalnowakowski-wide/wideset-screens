import type * as ModalPrimitive from '@radix-ui/react-dialog';
import type { VariantProps } from 'class-variance-authority';
import type { ComponentPropsWithoutRef, HTMLAttributes } from 'react';

import { statusModalContainerVariants } from './StatusModal.variants';

export type StatusModalStatus = NonNullable<
  VariantProps<typeof statusModalContainerVariants>['status']
>;

export type StatusModalOrientation = NonNullable<
  VariantProps<typeof statusModalContainerVariants>['orientation']
>;

export type StatusModalContainerProps = ComponentPropsWithoutRef<typeof ModalPrimitive.Content> & {
  status?: StatusModalStatus;
  orientation?: StatusModalOrientation;
  showCloseButton?: boolean;
  persistent?: boolean;
  autoFocusOnOpen?: boolean;
};

export type StatusModalTitleProps = ComponentPropsWithoutRef<typeof ModalPrimitive.Title> & {
  status?: StatusModalStatus;
  orientation?: StatusModalOrientation;
};

export type StatusModalContentProps = ComponentPropsWithoutRef<'div'>;

export type StatusModalFooterProps = HTMLAttributes<HTMLDivElement> & {
  orientation?: StatusModalOrientation;
};
