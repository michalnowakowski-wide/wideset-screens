import { cn } from 'src/lib/utils';

import { DescriptionProps } from './Tile.types';

const TileDescription = ({ children, className, ref, ...props }: DescriptionProps) => {
  return (
    <p ref={ref} {...props} className={cn('typography-body-sm text-static-subtle', className)}>
      {children}
    </p>
  );
};

TileDescription.displayName = 'Tile.Description';

export { TileDescription };
