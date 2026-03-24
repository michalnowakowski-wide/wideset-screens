import { cn } from 'src/lib/utils';

import { useBadgeContext } from './Badge.context';
import { IconProps } from './Badge.types';
import { iconVariants } from './Badge.variants';

const BadgeIcon = ({ Icon, className, ...props }: IconProps) => {
  const { size } = useBadgeContext();

  return <Icon className={cn(iconVariants({ size }), className)} {...props} />;
};

BadgeIcon.displayName = 'Badge.Icon';

export { BadgeIcon };
