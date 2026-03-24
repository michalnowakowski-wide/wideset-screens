import { cn } from 'src/lib/utils';

import { ScrollArea } from '../scroll-area/ScrollArea';
import { ModalContentProps } from './Modal.types';

const ModalContent = ({ className, contentClassName, ...props }: ModalContentProps) => (
  <ScrollArea className={cn('grow', className)}>
    <div className={cn('min-h-full p-12', contentClassName)} {...props} />
  </ScrollArea>
);

ModalContent.displayName = 'Modal.Content';

export { ModalContent };
