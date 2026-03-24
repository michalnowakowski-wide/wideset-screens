import { cn } from 'src/lib/utils';

import { IconProps } from './ActionTile.types';

const ActionTileIcon = ({ className, Icon, ...props }: IconProps) => (
  <div className="flex size-14 items-center justify-center">
    <Icon className={cn('text-dynamic-secondary-default size-11', className)} {...props} />
  </div>
);

ActionTileIcon.displayName = 'ActionTile.Icon';

export { ActionTileIcon };
