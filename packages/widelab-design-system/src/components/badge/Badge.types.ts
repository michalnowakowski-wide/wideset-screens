import { VariantProps } from 'class-variance-authority';
import { SvgIconComponentType } from 'src/types/icon.types';

import { badgeVariants } from './Badge.variants';

export type BadgeProps = {
  children?: React.ReactNode;
  className?: string;
} & Omit<React.ComponentProps<'div'>, 'color'> &
  VariantProps<typeof badgeVariants>;

export type IconProps = {
  className?: string;
  Icon: SvgIconComponentType;
};

export type BadgeContextValue = {
  size: VariantProps<typeof badgeVariants>['size'];
};
