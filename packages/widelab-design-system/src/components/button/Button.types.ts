import { type VariantProps } from 'class-variance-authority';
import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ForwardRefExoticComponent,
  HTMLAttributes,
  PropsWithoutRef,
  RefAttributes,
} from 'react';
import { SvgIconComponentType } from 'src/types/icon.types';

import { buttonVariants } from './Button.variants';
import { ButtonIcon } from './ButtonIcon';
import { ButtonTruncatedText } from './ButtonTruncatedText';
import { iconButtonVariants } from './IconButton.variants';
import { linkButtonVariants } from './LinkButton.variants';
import { splitButtonVariants } from './SplitButton.variants';

export type ButtonContextValue = {
  size: VariantProps<typeof buttonVariants>['size'];
  preset: VariantProps<typeof buttonVariants>['preset'];
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export type ButtonIconProps = {
  Icon: SvgIconComponentType;
} & HTMLAttributes<HTMLDivElement>;

export type ButtonWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<ButtonProps> & RefAttributes<HTMLButtonElement>
> & {
  Icon: typeof ButtonIcon;
  TruncatedText: typeof ButtonTruncatedText;
  variants: typeof buttonVariants;
};

export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof iconButtonVariants> & {
    asChild?: boolean;
    icon: ButtonIconProps['Icon'];
    iconClassName?: string;
  };

export type IconButtonWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<IconButtonProps> & RefAttributes<HTMLButtonElement>
> & {
  Icon: typeof ButtonIcon;
  variants: typeof iconButtonVariants;
};

export type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof linkButtonVariants> & {
    asChild?: boolean;
    disabled?: boolean;
  };

export type LinkButtonWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<LinkButtonProps> & RefAttributes<HTMLAnchorElement>
> & {
  variants: typeof linkButtonVariants;
  TruncatedText: typeof ButtonTruncatedText;
};

export type SplitButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof splitButtonVariants> & {
    icon: ButtonIconProps['Icon'];
  };

export type SplitButtonWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<SplitButtonProps> & RefAttributes<HTMLButtonElement>
> & {
  Icon: typeof ButtonIcon;
  TruncatedText: typeof ButtonTruncatedText;
  variants: typeof splitButtonVariants;
};
