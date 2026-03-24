import * as TooltipPrimitive from '@radix-ui/react-tooltip';

import { TooltipProps } from './Tooltip.types';
import { TooltipContent } from './TooltipContent';
import { TooltipContext } from './TooltipContext';
import { TooltipDescription } from './TooltipDescription';
import { TooltipLabel } from './TooltipLabel';

const Tooltip = ({
  children,
  variant = 'default',
  delayDuration = 100,
  arrow = true,
  ...props
}: TooltipProps) => (
  <TooltipPrimitive.Provider delayDuration={delayDuration}>
    <TooltipContext.Provider value={{ variant, arrow }}>
      <TooltipPrimitive.Root {...props}>{children}</TooltipPrimitive.Root>
    </TooltipContext.Provider>
  </TooltipPrimitive.Provider>
);

Tooltip.Content = TooltipContent;
Tooltip.Trigger = TooltipPrimitive.Trigger;
Tooltip.Trigger.displayName = 'Tooltip.Trigger';
Tooltip.Provider = TooltipPrimitive.Provider;
Tooltip.Provider.displayName = 'Tooltip.Provider';
Tooltip.Root = TooltipPrimitive.Root;
Tooltip.Root.displayName = 'Tooltip.Root';
Tooltip.Portal = TooltipPrimitive.Portal;
Tooltip.Portal.displayName = 'Tooltip.Portal';
Tooltip.Label = TooltipLabel;
Tooltip.Description = TooltipDescription;

export { Tooltip };
