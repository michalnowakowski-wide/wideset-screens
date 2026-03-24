import { cn } from 'src/lib/utils';

import { ActionTileProps } from './ActionTile.types';
import { tileVariants } from './ActionTile.variants';
import { ActionTileDescription } from './ActionTileDescription';
import { ActionTileEntity } from './ActionTileEntity';
import { ActionTileIcon } from './ActionTileIcon';
import { ActionTileTitle } from './ActionTileTitle';

const ActionTile = ({
  className,
  children,
  style,
  title,
  description,
  entity,
  icon,
  disabled,
  ref,
  ...props
}: ActionTileProps) => {
  return (
    <div
      ref={ref}
      className={cn(tileVariants({ style, disabled }), className)}
      {...props}
      tabIndex={disabled ? -1 : 0}
      role="button"
      aria-disabled={disabled || undefined}
    >
      {entity && <ActionTileEntity Icon={entity} />}
      {(title || description) && (
        <div className="flex flex-1 flex-col gap-3">
          {title && <ActionTileTitle>{title}</ActionTileTitle>}
          {description && <ActionTileDescription>{description}</ActionTileDescription>}
        </div>
      )}
      {icon && <ActionTileIcon className="ml-auto" Icon={icon} />}
      {children}
    </div>
  );
};

ActionTile.displayName = 'ActionTile';
ActionTile.Title = ActionTileTitle;
ActionTile.Description = ActionTileDescription;
ActionTile.Entity = ActionTileEntity;
ActionTile.Icon = ActionTileIcon;

export { ActionTile };
