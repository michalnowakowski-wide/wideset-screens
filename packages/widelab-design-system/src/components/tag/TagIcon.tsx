import { forwardRef } from 'react';
import { cn } from 'src/lib/utils';

import { useTagContext } from './Tag.context';
import { TagIconProps } from './Tag.types';
import { iconVariants } from './Tag.variants';

const TagIcon = forwardRef<HTMLDivElement, TagIconProps>(({ className, Icon, ...props }, ref) => {
  const { size, color } = useTagContext();

  return (
    <div ref={ref} {...props}>
      <Icon className={cn(iconVariants({ size, color }), className)} />
    </div>
  );
});

TagIcon.displayName = 'Tag.Icon';

export { TagIcon };
