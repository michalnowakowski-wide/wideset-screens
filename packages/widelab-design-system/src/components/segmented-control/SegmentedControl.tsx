import * as ToggleGroup from '@radix-ui/react-toggle-group';
import { useState } from 'react';
import { cn } from 'src/lib/utils';

import { SegmentedControlContext } from './SegmentedControl.context';
import { SegmentedControlProps } from './SegmentedControl.types';
import { segmentedControlVariants } from './SegmentedControl.variants';
import { SegmentedControlIcon } from './SegmentedControlIcon';
import { SegmentedControlItem } from './SegmentedControlItem';

const SegmentedControl = ({
  children,
  size = 'md',
  variant = 'regular',
  className,
  ref,
  value,
  defaultValue,
  onValueChange,
  disabled,
}: SegmentedControlProps) => {
  const [internalValue, setInternalValue] = useState(defaultValue);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const handleValueChange = (newValue: string) => {
    if (!newValue) return;

    if (!isControlled) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
  };

  return (
    <SegmentedControlContext.Provider value={{ size, variant }}>
      <ToggleGroup.Root
        ref={ref}
        className={cn(segmentedControlVariants({ size, variant }), className)}
        type="single"
        value={currentValue}
        onValueChange={handleValueChange}
        disabled={disabled}
      >
        {children}
      </ToggleGroup.Root>
    </SegmentedControlContext.Provider>
  );
};

SegmentedControl.displayName = 'SegmentedControl';
SegmentedControl.Item = SegmentedControlItem;
SegmentedControl.Icon = SegmentedControlIcon;

export { SegmentedControl };
