import { cn } from 'src/lib/utils';

import { TitleProps } from './ActionTile.types';

const ActionTileTitle = ({ children, className, ref, ...props }: TitleProps) => {
  return (
    <p
      ref={ref}
      {...props}
      className={cn(
        'text-static-strong typography-label-strong-sm group-[.is-disabled]:text-static-subtle',
        className,
      )}
    >
      {children}
    </p>
  );
};

ActionTileTitle.displayName = 'ActionTile.Title';

export { ActionTileTitle };
