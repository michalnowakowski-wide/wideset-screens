import React, { forwardRef, isValidElement } from 'react';
import { IconCheckboxCircleFill, IconClose, IconError, IconInfo } from 'src/icons';
import { cn } from 'src/lib/utils';

import { IconButton } from '../button/IconButton';
import { ProgressBar } from '../progress-bar/ProgressBar';
import {
  ToastActionProps,
  type ToastDescriptionProps,
  type ToastMessageProps,
  type ToastProps,
  type ToastStatus,
  type ToastWithSubComponents,
} from './Toast.types';
import { toastIconExpandedVariants, toastVariants } from './Toast.variants';
import { ToastAction } from './ToastAction';
import { ToastDescription } from './ToastDescription';
import { ToastMessage } from './ToastMessage';

const iconsMap: Record<ToastStatus, typeof IconCheckboxCircleFill | null> = {
  error: IconError,
  success: IconCheckboxCircleFill,
  info: IconInfo,
  neutral: null,
};

const isToastSlot = (child: React.ReactNode, slot: React.ElementType) =>
  isValidElement(child) && child.type === slot;

const Toast = forwardRef<HTMLDivElement, ToastProps>(
  (
    {
      className,
      status,
      variant = 'basic',
      progress,
      footer,
      duration,
      onDismiss,
      children,
      ...props
    },
    ref,
  ) => {
    const IconComponent = iconsMap[status as ToastStatus];
    const isExpanded = variant === 'expanded';
    const childArray = React.Children.toArray(children);

    const messageSlot = childArray.find((child) => isToastSlot(child, ToastMessage)) as
      | React.ReactElement<ToastMessageProps>
      | undefined;
    const descriptionSlot = childArray.find((child) => isToastSlot(child, ToastDescription)) as
      | React.ReactElement<ToastDescriptionProps>
      | undefined;
    const actionSlot = childArray.find((child) => isToastSlot(child, ToastAction)) as
      | React.ReactElement<ToastActionProps>
      | undefined;

    const messageContent = messageSlot
      ? messageSlot.props.children
      : childArray.filter(
          (child) =>
            !isToastSlot(child, ToastMessage) &&
            !isToastSlot(child, ToastDescription) &&
            !isToastSlot(child, ToastAction),
        );

    return (
      <div
        ref={ref}
        className={cn(toastVariants({ status, variant }), className)}
        role={status === 'error' ? 'alert' : 'status'}
        {...props}
      >
        {isExpanded ? (
          <div className="flex flex-1 flex-col">
            <div className="flex items-start gap-5 pr-5 pb-9 pl-9">
              {IconComponent && <IconComponent className={toastIconExpandedVariants({ status })} />}

              <div className="flex-1">
                <div className="flex items-start justify-between gap-7">
                  <div className="typography-body-md">
                    <div className={cn('text-static-base', Boolean(descriptionSlot) && 'mb-5')}>
                      {messageContent}
                    </div>
                    {descriptionSlot}
                  </div>

                  {onDismiss && (
                    <IconButton
                      icon={IconClose}
                      preset="ghost"
                      variant="secondary"
                      size="md"
                      aria-label="Dismiss"
                      onClick={onDismiss}
                      className="size-14 p-0"
                    />
                  )}
                </div>

                {actionSlot && (
                  <div className="mt-9 flex flex-wrap items-center gap-7">{actionSlot}</div>
                )}
              </div>
            </div>

            {footer && (
              <div className="bg-static-alpha-subtle typography-body-md text-static-subtle px-9 py-7">
                {typeof footer === 'function' ? footer(duration ?? 0) : footer}
              </div>
            )}

            {typeof progress === 'number' && <ProgressBar value={progress} />}
          </div>
        ) : (
          <>
            {IconComponent && <IconComponent className="mr-5 size-11" />}
            <div className="flex flex-1 items-center justify-between gap-7">
              <div className="typography-body-md">{messageContent}</div>
              {actionSlot}
            </div>
            <div className="ml-auto">
              {onDismiss && (
                <IconButton
                  icon={IconClose}
                  preset="ghost"
                  variant="inverse"
                  size="md"
                  aria-label="Dismiss"
                  onClick={onDismiss}
                  className="ml-3 size-14 p-0"
                />
              )}
            </div>
          </>
        )}
      </div>
    );
  },
) as ToastWithSubComponents;

Toast.displayName = 'Toast';

Toast.Action = ToastAction;
Toast.Message = ToastMessage;
Toast.Description = ToastDescription;

export { Toast };
