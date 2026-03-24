import { cn } from 'src/lib/utils';

import { EntityProps } from './ActionTile.types';

const ActionTileEntity = ({ className, Icon, ...props }: EntityProps) => (
  <div className="rounded-control-lg bg-non-semantic-purple-strong flex size-14 items-center justify-center">
    <Icon className={cn('text-non-semantic-purple-on-strong size-11', className)} {...props} />
  </div>
);

ActionTileEntity.displayName = 'ActionTile.Entity';

export { ActionTileEntity };
