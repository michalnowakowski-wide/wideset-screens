import * as SliderPrimitive from '@radix-ui/react-slider';
import React, { useState } from 'react';
import { cn } from 'src/lib/utils';

import { SliderProps, SliderWithVariants } from './Slider.types';
import { SliderLabel } from './SliderLabel';
import { SliderThumb } from './SliderThumb';

const Slider = React.forwardRef<React.ComponentRef<typeof SliderPrimitive.Root>, SliderProps>(
  (
    {
      className,
      type = 'single',
      min = 0,
      max = 100,
      value,
      defaultValue,
      onValueChange,
      step = 1,
      labels,
      showTooltipValue,
      ...props
    },
    ref,
  ) => {
    const computedDefaultValue = defaultValue ?? (type === 'single' ? [min] : [min, max]);
    const [internalValue, setInternalValue] = useState<number[]>(value ?? computedDefaultValue);

    const currentValue = value ?? internalValue;

    const handleValueChange = (newValue: number[]) => {
      setInternalValue(newValue);
      onValueChange?.(newValue);
    };

    const isLeftLabelVisible = labels === 'left' || labels === 'side';
    const isRightLabelVisible = labels === 'right' || labels === 'side';
    const isSideLayout = labels === 'left' || labels === 'right' || labels === 'side';

    return (
      <div className={cn(isSideLayout && 'flex items-center gap-9', className)}>
        {isLeftLabelVisible && <SliderLabel>{min}</SliderLabel>}
        <div className="w-full">
          <SliderPrimitive.Root
            ref={ref}
            className={cn('relative flex h-4 w-full touch-none items-center select-none')}
            min={min}
            max={max}
            value={value}
            defaultValue={computedDefaultValue}
            onValueChange={handleValueChange}
            step={step}
            {...props}
          >
            <SliderPrimitive.Track className="rounded-control-100 bg-static-background-strong relative h-3 w-full grow overflow-hidden">
              <SliderPrimitive.Range
                className={cn(
                  'absolute h-full',
                  props.disabled ? 'bg-dynamic-primary-disabled' : 'bg-dynamic-primary-default',
                )}
              />
            </SliderPrimitive.Track>
            <SliderThumb value={currentValue[0]} showTooltipValue={showTooltipValue} />
            {type === 'range' && (
              <SliderThumb value={currentValue[1]} showTooltipValue={showTooltipValue} />
            )}
          </SliderPrimitive.Root>
          {labels === 'bottom' && (
            <div className="flex justify-between pt-8">
              <SliderLabel>{min}</SliderLabel>
              <SliderLabel>{max}</SliderLabel>
            </div>
          )}
        </div>
        {isRightLabelVisible && <SliderLabel>{max}</SliderLabel>}
      </div>
    );
  },
) as SliderWithVariants;

Slider.displayName = 'Slider';
Slider.Label = SliderLabel;

export { Slider, SliderLabel };
