import { cn } from 'src/lib/utils';

import { Button } from '../button/Button';
import { InlineAlertActionProps } from './InlineAlert.types';

const InlineAlertAction = ({
  preset = 'border',
  variant = 'secondary',
  size = 'md',
  children,
  className,
  ...props
}: InlineAlertActionProps) => (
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

InlineAlertAction.displayName = 'InlineAlert.Action';

export { InlineAlertAction };
