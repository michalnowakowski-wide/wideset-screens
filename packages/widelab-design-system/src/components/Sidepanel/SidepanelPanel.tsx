import * as SidepanelPrimitive from '@radix-ui/react-dialog';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import { SidepanelPanelProps } from './Sidepanel.types';
import { sidepanelPanelVariants } from './Sidepanel.variants';
import { SidepanelOverlay } from './SidepanelOverlay';

const SidepanelPanel = React.forwardRef<
  React.ComponentRef<typeof SidepanelPrimitive.Content>,
  SidepanelPanelProps
>(({ side = 'right', size, className, children, ...props }, ref) => (
  <SidepanelPrimitive.Portal>
    <SidepanelOverlay />
    <SidepanelPrimitive.Content
      ref={ref}
      className={cn(sidepanelPanelVariants({ side, size }), className)}
      {...props}
    >
      {children}
    </SidepanelPrimitive.Content>
  </SidepanelPrimitive.Portal>
));
SidepanelPanel.displayName = SidepanelPrimitive.Content.displayName;

export { SidepanelPanel };
