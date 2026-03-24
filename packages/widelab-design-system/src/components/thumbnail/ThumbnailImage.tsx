import { cn } from 'src/lib/utils';

import { ThumbnailImageProps } from './Thumbnail.types';

export const ThumbnailImage = ({ src, alt, className, ...props }: ThumbnailImageProps) => (
  <img src={src} alt={alt} className={cn('size-full object-cover', className)} {...props} />
);

ThumbnailImage.displayName = 'Thumbnail.Image';
