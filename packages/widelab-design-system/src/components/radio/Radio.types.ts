import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { VariantProps } from 'class-variance-authority';
import { HTMLAttributes } from 'react';

import { radioVariants } from './Radio.variants';
import type { RadioDescription } from './RadioDescription';
import type { RadioGroup } from './RadioGroup';
import type { RadioLabel } from './RadioLabel';

export type RadioContextType = {
  disabled?: boolean;
  id?: string;
};

type RadioPropsBase = React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> &
  VariantProps<typeof radioVariants>;

type RadioPropsWithLabel = RadioPropsBase & {
  label: string;
  description?: string;
  children?: never;
};

type RadioPropsWithChildren = RadioPropsBase & {
  label?: never;
  description?: never;
  children?: React.ReactNode;
};

type RadioPropsWithoutLabel = RadioPropsBase & {
  label?: never;
  description?: never;
  children?: never;
};

export type RadioProps = RadioPropsWithLabel | RadioPropsWithChildren | RadioPropsWithoutLabel;

export type RadioWithVariants = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<RadioProps> &
    React.RefAttributes<React.ComponentRef<typeof RadioGroupPrimitive.Item>>
> & {
  variants: typeof radioVariants;
  Group: typeof RadioGroup;
  Label: typeof RadioLabel;
  Description: typeof RadioDescription;
};

export type RadioGroupProps = React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>;

export type RadioLabelProps = HTMLAttributes<HTMLLabelElement> & {
  htmlFor?: string;
};
