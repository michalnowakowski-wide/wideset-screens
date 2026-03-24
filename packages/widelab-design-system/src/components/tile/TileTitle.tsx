import { cn } from 'src/lib/utils';

import { TitleProps } from './Tile.types';

const TileTitle = ({ children, className, ref, ...props }: TitleProps) => {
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

TileTitle.displayName = 'Tile.Title';

export { TileTitle };
