import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { VariantProps } from 'class-variance-authority';
import { HTMLAttributes } from 'react';

import { checkboxVariants } from './Checkbox.variants';
import type { CheckboxDescription } from './CheckboxDescription';
import type { CheckboxGroup } from './CheckboxGroup';
import type { CheckboxLabel } from './CheckboxLabel';

export type CheckboxContextType = {
  disabled?: boolean;
  id?: string;
};

type CheckboxPropsBase = React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> &
  VariantProps<typeof checkboxVariants>;

type CheckboxPropsWithLabel = CheckboxPropsBase & {
  label: string;
  description?: string;
  children?: never;
};

type CheckboxPropsWithChildren = CheckboxPropsBase & {
  label?: never;
  description?: never;
  children?: React.ReactNode;
};

type CheckboxPropsWithoutLabel = CheckboxPropsBase & {
  label?: never;
  description?: never;
  children?: never;
};

export type CheckboxProps =
  | CheckboxPropsWithLabel
  | CheckboxPropsWithChildren
  | CheckboxPropsWithoutLabel;

export type CheckboxWithVariants = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<CheckboxProps> &
    React.RefAttributes<React.ComponentRef<typeof CheckboxPrimitive.Root>>
> & {
  variants: typeof checkboxVariants;
  Group: typeof CheckboxGroup;
  Label: typeof CheckboxLabel;
  Description: typeof CheckboxDescription;
};

export type CheckboxLabelProps = HTMLAttributes<HTMLLabelElement> & {
  htmlFor?: string;
};

export type CheckboxGroupProps = React.PropsWithChildren<{
  orientation?: 'horizontal' | 'vertical';
}>;
