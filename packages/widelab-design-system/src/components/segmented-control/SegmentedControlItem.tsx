import * as ToggleGroup from '@radix-ui/react-toggle-group';
import { cn } from 'src/lib/utils';

import { useSegmentedControlContext } from './SegmentedControl.context';
import { SegmentedControlItemProps } from './SegmentedControl.types';
import {
  segmentedControlIconVariants,
  segmentedControlItemVariants,
} from './SegmentedControl.variants';

const SegmentedControlItem = ({
  className,
  children,
  Icon,
  ref,
  ...props
}: SegmentedControlItemProps) => {
  const { size, variant } = useSegmentedControlContext();

  return (
    <ToggleGroup.Item
      ref={ref}
      className={cn(segmentedControlItemVariants({ size, variant }), className)}
      {...props}
    >
      {Icon && <Icon className={cn(segmentedControlIconVariants({ size }))} />}
      {children}
    </ToggleGroup.Item>
  );
};

SegmentedControlItem.displayName = 'SegmentedControl.Item';

export { SegmentedControlItem };
