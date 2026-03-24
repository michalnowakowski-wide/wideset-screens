import { forwardRef } from 'react';
import { cn } from 'src/lib/utils';

import type { ThumbnailWithSubComponents } from './Thumbnail.types';
import { ThumbnailProps } from './Thumbnail.types';
import { thumbnailVariants } from './Thumbnail.variants';
import { ThumbnailContext } from './ThumbnailContext';
import { ThumbnailIcon } from './ThumbnailIcon';
import { ThumbnailImage } from './ThumbnailImage';

export const Thumbnail = forwardRef<HTMLDivElement, ThumbnailProps>(
  ({ className, size, children, ...props }, ref) => (
    <ThumbnailContext.Provider value={{ size }}>
      <div ref={ref} className={cn(thumbnailVariants({ size }), className)} {...props}>
        {children}
      </div>
    </ThumbnailContext.Provider>
  ),
) as ThumbnailWithSubComponents;

Thumbnail.displayName = 'Thumbnail';
Thumbnail.Icon = ThumbnailIcon;
Thumbnail.Image = ThumbnailImage;
