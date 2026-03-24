import { type VariantProps } from 'class-variance-authority';
import {
  type ComponentPropsWithoutRef,
  type ComponentType,
  type ForwardRefExoticComponent,
  type HTMLAttributes,
  type PropsWithoutRef,
  type ReactNode,
  type RefAttributes,
} from 'react';

import { type ButtonProps } from '../button/Button.types';
import { toastVariants } from './Toast.variants';

export type ToastStatus = NonNullable<VariantProps<typeof toastVariants>['status']>;

export type ToastVariant = 'basic' | 'expanded';

type ToastFooter = ReactNode | ((duration: number) => ReactNode);

type ToastShowOptionsBasic = {
  variant?: 'basic';
  description?: string;
  footer?: never;
};

type ToastShowOptionsExpanded = {
  variant: 'expanded';
  description?: string;
  footer?: ToastFooter;
};

export type ToastShowOptions = ToastShowOptionsBasic | ToastShowOptionsExpanded;

export type ToastShowConfig = {
  content: ReactNode;
  action?: ReactNode;
  status?: ToastStatus;
  duration?: number;
} & ToastShowOptions;

export type ToastPosition =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left'
  | 'top-center'
  | 'bottom-center';

export type ToastItem = {
  id: string;
  content: ReactNode;
  action?: ReactNode;
  status?: ToastStatus;
  variant?: ToastVariant;
  description?: string;
  footer?: ToastFooter;
  duration?: number;
  isExiting?: boolean;
  createdAt: number;
};

export type ToastContextType = {
  showToast: (config: ToastShowConfig) => string;
  dismissToast: (id: string) => void;
};

type ToastPropsBase = HTMLAttributes<HTMLDivElement> & {
  onDismiss?: () => void;
  progress?: number;
  duration?: number;
} & VariantProps<typeof toastVariants>;

type ToastPropsBasic = ToastPropsBase & {
  variant?: 'basic';
  footer?: never;
};

type ToastPropsExpanded = ToastPropsBase & {
  variant: 'expanded';
  footer?: ToastFooter;
};

export type ToastProps = ToastPropsBasic | ToastPropsExpanded;

export type ToastActionProps = ButtonProps;

export type ToastMessageProps = {
  children: ReactNode;
};

export type ToastDescriptionProps = ComponentPropsWithoutRef<'span'>;

export type ToastContainerProps = {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
  position: ToastPosition;
  now: number;
};

export type ToastProviderProps = {
  children: ReactNode;
  position?: ToastPosition;
};

export type ToastWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<ToastProps> & RefAttributes<HTMLDivElement>
> & {
  Action: ComponentType<ToastActionProps>;
  Message: ComponentType<ToastMessageProps>;
  Description: ComponentType<ToastDescriptionProps>;
};
