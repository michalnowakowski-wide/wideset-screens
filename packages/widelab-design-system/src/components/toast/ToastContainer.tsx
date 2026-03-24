import { Toast } from './Toast';
import { ToastContainerProps, ToastItem, ToastPosition } from './Toast.types';

const getPositionClasses = (position: ToastPosition): string => {
  const baseClasses = 'fixed z-[20000] flex flex-col gap-5 max-w-sm';

  switch (position) {
    case 'top-right':
      return `${baseClasses} top-9 right-9`;
    case 'top-left':
      return `${baseClasses} top-9 left-9`;
    case 'bottom-right':
      return `${baseClasses} bottom-9 right-9`;
    case 'bottom-left':
      return `${baseClasses} bottom-9 left-9`;
    case 'top-center':
      return `${baseClasses} top-9 left-1/2 transform -translate-x-1/2`;
    case 'bottom-center':
      return `${baseClasses} bottom-9 left-1/2 transform -translate-x-1/2`;
    default:
      return `${baseClasses} bottom-9 right-9`;
  }
};

const getAnimationClasses = (position: ToastPosition, isExiting: boolean): string => {
  if (isExiting) {
    switch (position) {
      case 'top-left':
      case 'bottom-left':
        return 'toast-exit-left';
      case 'bottom-center':
      case 'bottom-right':
        return 'toast-exit-bottom';
      default:
        return 'toast-exit';
    }
  } else {
    switch (position) {
      case 'top-left':
      case 'bottom-left':
        return 'toast-enter-left';
      case 'bottom-center':
      case 'bottom-right':
        return 'toast-enter-bottom';
      default:
        return 'toast-enter';
    }
  }
};

const getToastTiming = (toast: ToastItem, now: number) => {
  const elapsed = now - toast.createdAt;
  const duration = Math.max(0, (toast.duration ?? 0) - elapsed);
  const progress =
    toast.duration && toast.duration > 0
      ? Math.min(100, Math.max(0, (elapsed / toast.duration) * 100))
      : undefined;

  return { duration, progress };
};

const ToastContainer = ({ toasts, onDismiss, position, now }: ToastContainerProps) => {
  if (toasts.length === 0) return null;

  return (
    <div className={getPositionClasses(position)}>
      {toasts.map((toast) => {
        const { duration, progress } = getToastTiming(toast, now);
        const isExpanded = toast.variant === 'expanded';
        const variantProps = isExpanded
          ? { variant: 'expanded' as const, footer: toast.footer }
          : { variant: toast.variant };

        return (
          <div key={toast.id} className={getAnimationClasses(position, toast.isExiting || false)}>
            <Toast
              status={toast.status}
              duration={duration}
              progress={progress}
              onDismiss={() => onDismiss(toast.id)}
              {...variantProps}
            >
              {typeof toast.content === 'string' ? (
                <Toast.Message>{toast.content}</Toast.Message>
              ) : (
                toast.content
              )}
              {toast.description && <Toast.Description>{toast.description}</Toast.Description>}
              {toast.action &&
                (typeof toast.action === 'string' ? (
                  <Toast.Action>{toast.action}</Toast.Action>
                ) : (
                  toast.action
                ))}
            </Toast>
          </div>
        );
      })}
    </div>
  );
};

ToastContainer.displayName = 'Toast.Container';

export { ToastContainer };
