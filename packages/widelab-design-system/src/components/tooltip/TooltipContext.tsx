import * as React from 'react';

import { TooltipVariant } from './Tooltip.types';

export const TooltipContext = React.createContext<{ variant: TooltipVariant; arrow: boolean }>({
  variant: 'default',
  arrow: true,
});
