import { forwardRef } from 'react';
import { cn } from 'src/lib/utils';

import { IconButton } from '../button/IconButton';
import { useTagContext } from './Tag.context';
import { TagIconButtonProps } from './Tag.types';
import { iconButtonIconVariants, iconButtonVariants } from './Tag.variants';

export const TagIconButton = forwardRef<HTMLButtonElement, TagIconButtonProps>(
  ({ onClick, Icon, className, ...props }, ref) => {
    const { size, color } = useTagContext();

    return (
      <IconButton
        ref={ref}
        preset="ghost"
        variant="secondary"
        icon={Icon}
        onClick={(event) => {
          event.stopPropagation();
          onClick?.(event);
        }}
        className={cn(iconButtonVariants({ size }), className)}
        iconClassName={iconButtonIconVariants({ size, color })}
        {...props}
      />
    );
  },
);

TagIconButton.displayName = 'Tag.IconButton';
