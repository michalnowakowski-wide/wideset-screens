import { cn } from 'src/lib/utils';

import { TileProps } from './Tile.types';
import { tileVariants } from './Tile.variants';
import { TileDescription } from './TileDescription';
import { TileIcon } from './TileIcon';
import { TileTitle } from './TileTitle';

const Tile = ({
  className,
  children,
  title,
  description,
  icon,
  disabled,
  selected,
  onClick,
  onKeyDown,
  ref,
  ...props
}: TileProps) => {
  const isInteractive = !disabled && (!!onClick || !!onKeyDown);
  const tabIndex = isInteractive ? 0 : -1;
  return (
    <div
      ref={ref}
      className={cn(tileVariants({ disabled, selected, isInteractive }), className)}
      {...props}
      onClick={onClick}
      onKeyDown={onKeyDown}
      tabIndex={tabIndex}
      role={isInteractive ? 'button' : undefined}
      aria-disabled={disabled || undefined}
      aria-selected={selected || undefined}
    >
      {icon && <TileIcon Icon={icon} />}
      {(title || description) && (
        <div className="flex flex-1 flex-col gap-3">
          {title && <TileTitle>{title}</TileTitle>}
          {description && <TileDescription>{description}</TileDescription>}
        </div>
      )}
      {children}
    </div>
  );
};

Tile.displayName = 'Tile';
Tile.Title = TileTitle;
Tile.Description = TileDescription;
Tile.Icon = TileIcon;

export { Tile };
