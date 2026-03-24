import * as RadixScrollArea from '@radix-ui/react-scroll-area';
import { cn } from 'src/lib/utils';

import { ScrollAreaProps } from './ScrollArea.types';

export const ScrollArea = ({
  orientation = 'vertical',
  indicatorHidden,
  children,
  className,
  ...props
}: ScrollAreaProps) => (
  <RadixScrollArea.Root className={cn('overflow-hidden', className)} {...props}>
    <RadixScrollArea.Viewport className="h-full w-full max-w-full min-w-0">
      {children}
    </RadixScrollArea.Viewport>
    <RadixScrollArea.Scrollbar
      className={cn(
        'flex touch-none rounded-xl bg-black/10 p-1 transition-colors select-none hover:bg-black/15',
        orientation === 'horizontal' ? 'h-5 flex-col' : 'w-5',
        indicatorHidden && 'h-0 w-0 bg-transparent',
      )}
      orientation={orientation}
    >
      <RadixScrollArea.Thumb className="relative flex-1 rounded-lg bg-neutral-500" />
    </RadixScrollArea.Scrollbar>
    <RadixScrollArea.Corner />
  </RadixScrollArea.Root>
);

ScrollArea.displayName = 'ScrollArea';
