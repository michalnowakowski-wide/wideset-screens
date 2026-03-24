import { cn } from 'src/lib/utils';

import { IconProps } from './Tile.types';

const TileIcon = ({ className, Icon, ref, ...props }: IconProps) => (
  <div ref={ref} className={cn('flex size-11 items-center justify-center', className)} {...props}>
    <Icon className="text-dynamic-secondary-default size-11" />
  </div>
);

TileIcon.displayName = 'Tile.Icon';

export { TileIcon };
