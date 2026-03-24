import { VariantProps } from 'class-variance-authority';
import {
  ForwardRefExoticComponent,
  HTMLAttributes,
  ImgHTMLAttributes,
  PropsWithoutRef,
  RefAttributes,
} from 'react';
import { SvgIconComponentType } from 'src/types/icon.types';

import { thumbnailVariants } from './Thumbnail.variants';
import type { ThumbnailIcon } from './ThumbnailIcon';
import type { ThumbnailImage } from './ThumbnailImage';

export type ThumbnailContextType = {
  size?: VariantProps<typeof thumbnailVariants>['size'];
};

export type ThumbnailCommonProps = {
  size?: VariantProps<typeof thumbnailVariants>['size'];
};

export type ThumbnailProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof thumbnailVariants>;

export type ThumbnailIconProps = React.SVGProps<SVGSVGElement> &
  ThumbnailCommonProps & {
    Icon: SvgIconComponentType;
  };

export type ThumbnailImageProps = ImgHTMLAttributes<HTMLImageElement> &
  ThumbnailCommonProps & {
    src: string;
    alt: string;
  };

export type ThumbnailWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<ThumbnailProps> & RefAttributes<HTMLDivElement>
> & {
  Icon: typeof ThumbnailIcon;
  Image: typeof ThumbnailImage;
};
