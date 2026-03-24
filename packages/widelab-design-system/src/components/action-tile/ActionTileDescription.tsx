import { cn } from 'src/lib/utils';

import { DescriptionProps } from './ActionTile.types';

const ActionTileDescription = ({ children, className, ref, ...props }: DescriptionProps) => {
  return (
    <p ref={ref} {...props} className={cn('typography-body-sm text-static-subtle', className)}>
      {children}
    </p>
  );
};

ActionTileDescription.displayName = 'ActionTile.Description';

export { ActionTileDescription };
