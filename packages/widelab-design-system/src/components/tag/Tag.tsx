import { forwardRef } from 'react';
import { cn } from 'src/lib/utils';

import { TagContext } from './Tag.context';
import { TagProps, TagWithSubComponents } from './Tag.types';
import { tagVariants } from './Tag.variants';
import { TagIcon } from './TagIcon';
import { TagIconButton } from './TagIconButton';

const Tag = forwardRef<HTMLDivElement, TagProps>(
  (
    {
      className,
      size = 'md',
      color = 'brand',
      preset = 'filled',
      rounded,
      children,
      truncate,
      iconOnly = false,
      ...props
    },
    ref,
  ) => {
    return (
      <TagContext.Provider value={{ size, color }}>
        <div
          className={cn(
            tagVariants({
              size,
              color,
              preset,
              rounded,
              truncate,
              iconOnly,
            }),
            className,
          )}
          ref={ref}
          {...props}
        >
          {truncate ? <span className="min-w-0 flex-1 truncate">{children}</span> : children}
        </div>
      </TagContext.Provider>
    );
  },
) as TagWithSubComponents;

Tag.displayName = 'Tag';
Tag.Icon = TagIcon;
Tag.IconButton = TagIconButton;

export { Tag };
