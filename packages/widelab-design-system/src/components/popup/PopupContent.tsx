import { cn } from 'src/lib/utils';

import { ScrollArea } from '../scroll-area/ScrollArea';
import { PopupContentProps } from './Popup.types';

const PopupContent = ({
  className,
  contentClassName,
  children,
  hasBorder = true,
  ...props
}: PopupContentProps) => (
  <ScrollArea
    className={cn('grow', hasBorder && 'border-dynamic-secondary-default border-t', className)}
  >
    <div className={cn('min-h-full p-11', contentClassName)} {...props}>
      {children}
    </div>
  </ScrollArea>
);
PopupContent.displayName = 'Popup.Content';

export { PopupContent };
