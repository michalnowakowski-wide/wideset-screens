import React, { forwardRef, isValidElement, useEffect, useState } from 'react';
import { IconCheckboxCircleFill, IconClose, IconError, IconInfo } from 'src/icons';
import { cn } from 'src/lib/utils';
import { type SvgIconComponentType } from 'src/types/icon.types';

import { IconButton } from '../button/IconButton';
import {
  type InlineAlertMessageProps,
  type InlineAlertProps,
  type InlineAlertTitleProps,
  type InlineAlertVariant,
  type InlineAlertWithSubComponents,
} from './InlineAlert.types';
import {
  inlineAlertCloseButtonVariants,
  inlineAlertIconVariants,
  inlineAlertVariants,
} from './InlineAlert.variants';
import { InlineAlertAction } from './InlineAlertAction';
import { InlineAlertMessage } from './InlineAlertMessage';
import { InlineAlertOutlet } from './InlineAlertOutlet';
import { InlineAlertTitle } from './InlineAlertTitle';

const iconsMap: Record<InlineAlertVariant, SvgIconComponentType> = {
  error: IconError,
  warning: IconError,
  success: IconCheckboxCircleFill,
  info: IconInfo,
};

const isSlot = (child: React.ReactNode, slot: React.ElementType) =>
  isValidElement(child) && child.type === slot;

const InlineAlert = forwardRef<HTMLDivElement, InlineAlertProps>(
  (
    {
      className,
      variant = 'info',
      orientation = 'horizontal',
      alertId,
      messageId,
      dismissed,
      title,
      message,
      onDismiss,
      persistent = false,
      children,
      ...props
    },
    ref,
  ) => {
    const IconComponent = iconsMap[variant as InlineAlertVariant];
    const childrenArray = React.Children.toArray(children);
    const [isDismissed, setIsDismissed] = useState(false);

    const isControlled = dismissed !== undefined;
    const isVisible = isControlled ? !dismissed : !isDismissed;

    useEffect(() => {
      if (isControlled || (!alertId && !messageId)) return;
      setIsDismissed(false);
    }, [alertId, messageId, isControlled]);

    const dismiss = () => {
      if (!isControlled) {
        setIsDismissed(true);
      }

      onDismiss?.();
    };

    const titleSlot = childrenArray.find((child) => isSlot(child, InlineAlertTitle)) as
      | React.ReactElement<InlineAlertTitleProps>
      | undefined;

    const messageSlot = childrenArray.find((child) => isSlot(child, InlineAlertMessage)) as
      | React.ReactElement<InlineAlertMessageProps>
      | undefined;

    const actions = childrenArray.filter(
      (child) => !isSlot(child, InlineAlertTitle) && !isSlot(child, InlineAlertMessage),
    );

    const resolvedTitle = titleSlot ? titleSlot.props.children : title;
    const resolvedMessage = messageSlot ? messageSlot.props.children : message;

    const icon = <IconComponent className={inlineAlertIconVariants({ variant })} />;

    const textContent = (
      <div className="flex flex-1 flex-col">
        {resolvedTitle && <span className="typography-label-strong-sm">{resolvedTitle}</span>}
        {resolvedMessage && <span className="typography-body-md">{resolvedMessage}</span>}
      </div>
    );

    const actionsContent = actions.length > 0 && (
      <div className="flex items-center gap-7">{actions}</div>
    );

    const closeButton = persistent ? null : (
      <IconButton
        icon={IconClose}
        preset="ghost"
        variant="secondary"
        size="sm"
        aria-label="Dismiss"
        onClick={dismiss}
        className={cn(inlineAlertCloseButtonVariants({ variant }))}
      />
    );

    if (!isVisible) return null;

    return (
      <div
        ref={ref}
        className={cn(
          inlineAlertVariants({ variant, orientation }),
          resolvedTitle ? 'items-start' : 'items-center',
          className,
        )}
        role={variant === 'error' ? 'alert' : 'status'}
        {...props}
      >
        {orientation === 'horizontal' ? (
          <>
            {icon}
            <div className="flex flex-1 items-center justify-between gap-7">
              {textContent}
              <div className="flex shrink-0 items-center gap-7">
                {actionsContent}
                {closeButton}
              </div>
            </div>
          </>
        ) : (
          <>
            <div
              className={cn(
                'flex w-full gap-7',
                Boolean(resolvedTitle) || actions.length > 0 ? 'items-start' : 'items-center',
              )}
            >
              {icon}
              <div className="flex flex-1 flex-col gap-7">
                {textContent}
                {actionsContent}
              </div>
              {closeButton}
            </div>
          </>
        )}
      </div>
    );
  },
) as InlineAlertWithSubComponents;

InlineAlert.displayName = 'InlineAlert';
InlineAlert.Title = InlineAlertTitle;
InlineAlert.Message = InlineAlertMessage;
InlineAlert.Action = InlineAlertAction;
InlineAlert.Outlet = InlineAlertOutlet;

export { InlineAlert };
