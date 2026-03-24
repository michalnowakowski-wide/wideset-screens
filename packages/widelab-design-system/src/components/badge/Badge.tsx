import { cn } from 'src/lib/utils';

import { BadgeContext } from './Badge.context';
import { BadgeProps } from './Badge.types';
import { badgeVariants } from './Badge.variants';
import { BadgeIcon } from './BadgeIcon';

const Badge = ({ children, color, size, className, emphasis, shape, ...props }: BadgeProps) => {
  return (
    <BadgeContext.Provider value={{ size }}>
      <div className={cn(badgeVariants({ color, size, emphasis, shape }), className)} {...props}>
        {children}
      </div>
    </BadgeContext.Provider>
  );
};

Badge.displayName = 'Badge';
Badge.Icon = BadgeIcon;

export { Badge };
