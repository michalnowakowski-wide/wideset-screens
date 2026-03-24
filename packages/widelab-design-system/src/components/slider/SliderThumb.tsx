import * as SliderPrimitive from '@radix-ui/react-slider';
import { PointerEvent, useRef, useState } from 'react';
import { cn } from 'src/lib/utils';

import { Tooltip } from '../tooltip/Tooltip';
import { SliderThumbProps, SliderTooltipPosition } from './Slider.types';

const thumbClassName = cn(
  'group shadow-forms-base flex h-9 w-12 items-center justify-center gap-2 rounded-full px-4 py-2',
  'border-dynamic-primary-default bg-static-foreground border-2',
  'hover:border-dynamic-primary-hover active:border-dynamic-primary-strong-default',
  'cursor-pointer outline-2 outline-offset-2 outline-transparent',
  'data-disabled:border-dynamic-secondary-disabled data-disabled:pointer-events-none',
);

const focusVisibleClassName = 'outline-dynamic-primary-default select-none';

const ThumbDots = () => (
  <>
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="bg-dynamic-primary-default block h-3 w-1 group-data-disabled:hidden"
      />
    ))}
  </>
);

const getTooltipSide = (
  showTooltipValue: SliderThumbProps['showTooltipValue'],
): SliderTooltipPosition => (typeof showTooltipValue === 'string' ? showTooltipValue : 'top');

export const SliderThumb = ({ value, showTooltipValue }: SliderThumbProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isFocusVisible, setIsFocusVisible] = useState(false);
  const isPointerFocusRef = useRef(false);

  const handlePointerDown = (e: PointerEvent<HTMLSpanElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    isPointerFocusRef.current = true;
  };

  const handleFocus = () => {
    setIsFocused(true);
    setIsFocusVisible(!isPointerFocusRef.current);
  };

  const handleBlur = () => {
    setIsFocused(false);
    setIsFocusVisible(false);
    isPointerFocusRef.current = false;
  };

  const className = cn(thumbClassName, isFocusVisible && focusVisibleClassName);

  const thumb = (
    <SliderPrimitive.Thumb
      className={className}
      aria-label="Slider thumb"
      onPointerDown={
        showTooltipValue ? handlePointerDown : () => (isPointerFocusRef.current = true)
      }
      onLostPointerCapture={showTooltipValue ? () => setIsDragging(false) : undefined}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <ThumbDots />
    </SliderPrimitive.Thumb>
  );

  if (!showTooltipValue) {
    return thumb;
  }

  return (
    <Tooltip open={isDragging || isFocused} arrow={false} variant="inverse" delayDuration={0}>
      <Tooltip.Trigger asChild>{thumb}</Tooltip.Trigger>
      <Tooltip.Content side={getTooltipSide(showTooltipValue)} className="m-2 px-3 py-2">
        <Tooltip.Label>{value}</Tooltip.Label>
      </Tooltip.Content>
    </Tooltip>
  );
};

SliderThumb.displayName = 'Slider.Thumb';
