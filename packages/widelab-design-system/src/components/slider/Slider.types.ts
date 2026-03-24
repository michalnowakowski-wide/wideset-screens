import * as SliderPrimitive from '@radix-ui/react-slider';
import React from 'react';

import { SliderLabel } from './SliderLabel';

export type SliderLabelProps = React.HTMLAttributes<HTMLSpanElement>;

export type SliderTooltipPosition = 'top' | 'right' | 'bottom' | 'left';

export type ShowTooltipValue = boolean | SliderTooltipPosition;

export type SliderThumbProps = {
  value?: number;
  showTooltipValue?: ShowTooltipValue;
};

export type SliderProps = React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> & {
  type?: 'single' | 'range';
  labels?: 'left' | 'right' | 'side' | 'bottom';
  showTooltipValue?: ShowTooltipValue;
};

export type SliderWithVariants = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<SliderProps> &
    React.RefAttributes<React.ComponentRef<typeof SliderPrimitive.Root>>
> & {
  Label: typeof SliderLabel;
};
