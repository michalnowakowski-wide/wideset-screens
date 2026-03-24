import { type VariantProps } from 'class-variance-authority';
import {
  type ComponentType,
  type ForwardRefExoticComponent,
  type HTMLAttributes,
  type PropsWithoutRef,
  type ReactNode,
  type RefAttributes,
} from 'react';

import { type ButtonProps } from '../button/Button.types';
import { inlineAlertVariants } from './InlineAlert.variants';

export type InlineAlertVariant = NonNullable<VariantProps<typeof inlineAlertVariants>['variant']>;

export type InlineAlertOrientation = NonNullable<
  VariantProps<typeof inlineAlertVariants>['orientation']
>;

export type InlineAlertProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof inlineAlertVariants> & {
    alertId?: string;
    messageId?: string;
    dismissed?: boolean;
    title?: string;
    message?: ReactNode;
    onDismiss?: () => void;
    persistent?: boolean;
  };

export type InlineAlertTitleProps = {
  children: ReactNode;
};

export type InlineAlertMessageProps = {
  children: ReactNode;
};

export type InlineAlertActionProps = ButtonProps;

export type InlineAlertWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<InlineAlertProps> & RefAttributes<HTMLDivElement>
> & {
  Title: ComponentType<InlineAlertTitleProps>;
  Message: ComponentType<InlineAlertMessageProps>;
  Action: ComponentType<InlineAlertActionProps>;
  Outlet: ForwardRefExoticComponent<
    PropsWithoutRef<InlineAlertOutletProps> & RefAttributes<InlineAlertOutletHandle>
  >;
};

export type InlineAlertShowConfig = {
  variant?: InlineAlertVariant;
  orientation?: InlineAlertOrientation;
  title?: string;
  message: ReactNode;
  action?: ReactNode | ReactNode[];
};

export type InlineAlertItem = InlineAlertShowConfig & {
  id: string;
};

export type InlineAlertOutletProps = HTMLAttributes<HTMLDivElement> & {
  inlineAlertClassName?: string;
  messageClassName?: string;
};

export type InlineAlertOutletHandle = {
  show: (config: InlineAlertShowConfig) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
};
