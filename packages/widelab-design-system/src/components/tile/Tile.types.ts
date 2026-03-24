import { VariantProps } from 'class-variance-authority';
import { SvgIconComponentType } from 'src/types/icon.types';

import { tileVariants } from './Tile.variants';

export type TileProps = React.HTMLAttributes<HTMLDivElement> & {
  className?: string;
  title?: string;
  description?: string;
  icon?: SvgIconComponentType;
  selected?: boolean;
  disabled?: boolean;
  ref?: React.Ref<HTMLDivElement>;
} & Omit<VariantProps<typeof tileVariants>, 'isInteractive'>;

export type TitleProps = React.HTMLAttributes<HTMLParagraphElement> & {
  ref?: React.Ref<HTMLParagraphElement>;
};

export type DescriptionProps = React.HTMLAttributes<HTMLParagraphElement> & {
  ref?: React.Ref<HTMLParagraphElement>;
};

export type IconProps = React.HTMLAttributes<HTMLDivElement> & {
  Icon: SvgIconComponentType;
  ref?: React.Ref<HTMLDivElement>;
};
