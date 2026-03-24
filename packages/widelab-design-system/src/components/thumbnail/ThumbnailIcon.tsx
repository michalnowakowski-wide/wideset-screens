import { cn } from 'src/lib/utils';

import { ThumbnailIconProps } from './Thumbnail.types';
import { thumbnailIconVariants } from './Thumbnail.variants';
import { useThumbnailContext } from './ThumbnailContext';

export const ThumbnailIcon = ({ size, Icon, className, ...props }: ThumbnailIconProps) => {
  const context = useThumbnailContext();

  return (
    <Icon
      className={cn(thumbnailIconVariants({ size: size || context?.size || 'md' }), className)}
      {...props}
    />
  );
};

ThumbnailIcon.displayName = 'Thumbnail.Icon';
