import { VariantProps } from 'class-variance-authority';
import {
  ForwardRefExoticComponent,
  HTMLAttributes,
  MouseEvent,
  PointerEvent,
  PropsWithChildren,
  PropsWithoutRef,
  ReactNode,
  RefAttributes,
} from 'react';

import { avatarVariants, statusVariants } from './Avatar.variants';
import type { AvatarGroup } from './AvatarGroup';
import type { AvatarIcon } from './AvatarIcon';
import type { AvatarImage } from './AvatarImage';
import type { AvatarInitials } from './AvatarInitials';
import type { AvatarMore } from './AvatarMore';
import type { AvatarStatus } from './AvatarStatus';

export type AvatarGroupContextType = {
  onMoreClick?: (event: MouseEvent<HTMLButtonElement>) => void;
} & AvatarCommonProps;

export type AvatarCommonProps = {
  size?: VariantProps<typeof avatarVariants>['size'];
  shape?: VariantProps<typeof avatarVariants>['shape'];
  status?: VariantProps<typeof statusVariants>['status'];
};

export type AvatarProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof avatarVariants> & {
    className?: string;
    src?: string;
    initials?: string;
    Icon?: ReactNode;
    fallback?: ReactNode | string;
    status?: 'online' | 'offline' | 'unavailable';
    onHover?: (event: PointerEvent<HTMLDivElement>) => void;
    onClick?: (event: PointerEvent<HTMLDivElement>) => void;
  };

export type ComponentTypeProperties = {
  src?: string;
  initials?: string;
  Icon?: ReactNode;
};

export type MoreProps = {
  className?: string;
} & PropsWithChildren<HTMLAttributes<HTMLButtonElement>> &
  Pick<AvatarCommonProps, 'size' | 'shape'>;

export type GroupProps = {
  className?: string;
  maxCount?: number;
  onMoreClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  layout?: 'row' | 'grid';
} & PropsWithChildren<HTMLAttributes<HTMLDivElement>> &
  AvatarCommonProps;

export type ImageProps = {
  src: string;
  alt: string;
  initials?: string;
  className?: string;
  fallback?: ReactNode | string;
} & AvatarCommonProps;

export type IconProps = {
  className?: string;
  Icon?: ReactNode;
} & AvatarCommonProps;

export type InitialsProps = {
  initials: string;
  className?: string;
} & AvatarCommonProps;

export type AvatarComponentProps = ImageProps | IconProps | InitialsProps;

export type StatusProps = {
  className?: string;
} & Pick<AvatarCommonProps, 'size' | 'status'>;

export type AvatarWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<AvatarProps> & RefAttributes<HTMLDivElement>
> & {
  Group: typeof AvatarGroup;
  More: typeof AvatarMore;
  Image: typeof AvatarImage;
  Icon: typeof AvatarIcon;
  Initials: typeof AvatarInitials;
  Status: typeof AvatarStatus;
};
