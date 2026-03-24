import { Slot } from '@radix-ui/react-slot';
import { cn } from 'src/lib/utils';

import { useSegmentedControlContext } from './SegmentedControl.context';
import { SegmentedControlIconProps } from './SegmentedControl.types';
import { segmentedControlIconVariants } from './SegmentedControl.variants';

const SegmentedControlIcon = ({ Icon, className, ...props }: SegmentedControlIconProps) => {
  const { size } = useSegmentedControlContext();

  return (
    <Slot className={cn(segmentedControlIconVariants({ size }), className)} {...props}>
      <Icon />
    </Slot>
  );
};

SegmentedControlIcon.displayName = 'SegmentedControl.Icon';

export { SegmentedControlIcon };
