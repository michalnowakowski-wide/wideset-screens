import { type VariantProps } from 'class-variance-authority';
import {
  ComponentProps,
  ForwardRefExoticComponent,
  HTMLAttributes,
  PropsWithoutRef,
  RefAttributes,
} from 'react';
import { SvgIconComponentType } from 'src/types/icon.types';

import { IconButton } from '../button/IconButton';
import { tagVariants } from './Tag.variants';
import { TagIcon } from './TagIcon';
import { TagIconButton } from './TagIconButton';

export type TagContextValue = {
  size: VariantProps<typeof tagVariants>['size'];
  color: VariantProps<typeof tagVariants>['color'];
};

export type TagProps = {
  truncate?: boolean;
  iconOnly?: boolean;
} & Omit<HTMLAttributes<HTMLDivElement>, 'color'> &
  VariantProps<typeof tagVariants>;

export type TagWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<TagProps> & RefAttributes<HTMLDivElement>
> & {
  Icon: typeof TagIcon;
  IconButton: typeof TagIconButton;
};

export type TagIconProps = HTMLAttributes<HTMLDivElement> & {
  Icon: SvgIconComponentType;
};

export type TagIconButtonProps = Omit<ComponentProps<typeof IconButton>, 'icon'> & {
  Icon: SvgIconComponentType;
};
