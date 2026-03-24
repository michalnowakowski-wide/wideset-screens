import { forwardRef } from 'react';
import { cn } from 'src/lib/utils';

import { useChipContext } from './Chip.context';
import { ChipIconProps } from './Chip.types';
import { chipIconVariants } from './Chip.variants';

const ChipIcon = forwardRef<SVGSVGElement, ChipIconProps>(({ className, Icon, ...props }, ref) => {
  const { size, variant, preset } = useChipContext();

  return (
    <Icon
      ref={ref}
      className={cn(chipIconVariants({ size, variant, preset }), className)}
      {...props}
    />
  );
});

ChipIcon.displayName = 'Chip.Icon';

export { ChipIcon };
