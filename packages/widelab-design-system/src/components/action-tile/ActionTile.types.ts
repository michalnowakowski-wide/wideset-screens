import { VariantProps } from 'class-variance-authority';
import { SvgIconComponentType } from 'src/types/icon.types';

import { tileVariants } from './ActionTile.variants';

export type ActionTileProps = React.HTMLAttributes<HTMLDivElement> & {
  className?: string;
  title?: string;
  description?: string;
  entity?: SvgIconComponentType;
  icon?: SvgIconComponentType;
  style?: 'border' | 'filled';
  ref?: React.Ref<HTMLDivElement>;
} & Omit<VariantProps<typeof tileVariants>, 'isInteractive'>;

export type TitleProps = React.HTMLAttributes<HTMLParagraphElement> & {
  ref?: React.Ref<HTMLParagraphElement>;
};

export type DescriptionProps = React.HTMLAttributes<HTMLParagraphElement> & {
  ref?: React.Ref<HTMLParagraphElement>;
};

export type EntityProps = React.SVGProps<SVGSVGElement> & {
  Icon: SvgIconComponentType;
};

export type IconProps = React.SVGProps<SVGSVGElement> & {
  Icon: SvgIconComponentType;
};
