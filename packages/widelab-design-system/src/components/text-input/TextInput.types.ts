import { type VariantProps } from 'class-variance-authority';
import {
  ComponentProps,
  ForwardRefExoticComponent,
  InputHTMLAttributes,
  PropsWithoutRef,
  ReactNode,
  RefAttributes,
  RefObject,
} from 'react';
import { SvgIconComponentType } from 'src/types/icon.types';

import { Button } from '../button/Button';
import { IconButton } from '../button/IconButton';
import { textInputVariants } from './TextInput.variants';
import { TextInputPrefix } from './TextInputPrefix';
import { TextInputSuffix } from './TextInputSuffix';

export type TextInputContextValue = {
  size: VariantProps<typeof textInputVariants>['size'];
  variant: VariantProps<typeof textInputVariants>['variant'];
  inputRef: RefObject<HTMLInputElement | null>;
  disabled?: boolean;
  clearable?: boolean;
  hasClearButton?: boolean;
  controlledInputProps?: {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  };
};

export type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> &
  VariantProps<typeof textInputVariants> & {
    clearable?: boolean;
    className?: string;
    children?: ReactNode;
    onClear?: () => void;
  };

export type TextInputWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<TextInputProps> & RefAttributes<HTMLDivElement>
> & {
  Prefix: typeof TextInputPrefix;
  Suffix: typeof TextInputSuffix;
  Input: typeof import('./TextInputInput').TextInputInput;
  IconButton: typeof import('./TextInputIconButton').TextInputIconButton;
  Button: typeof import('./TextInputButton').TextInputButton;
  Icon: typeof import('./TextInputIcon').TextInputIcon;
  variants: typeof textInputVariants;
};

export type TextInputInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  className?: string;
};

export type TextInputIconButtonProps = ComponentProps<typeof IconButton>;

export type TextInputButtonProps = ComponentProps<typeof Button>;

export type TextInputIconProps = {
  Icon: SvgIconComponentType;
  className?: string;
};
