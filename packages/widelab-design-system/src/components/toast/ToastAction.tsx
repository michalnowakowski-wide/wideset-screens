import { cn } from 'src/lib/utils';

import { Button } from '../button/Button';
import { ToastActionProps } from './Toast.types';

const ToastAction = ({
  preset = 'border',
  variant = 'inverse',
  size = 'md',
  children,
  className,
  ...props
}: ToastActionProps) => (
  <Button
    preset={preset}
    variant={variant}
    size={size}
    className={cn('h-14 py-0', className)}
    {...props}
  >
    {children}
  </Button>
);

ToastAction.displayName = 'Toast.Action';

export { ToastAction };
