import * as RadixSwitch from '@radix-ui/react-switch';
import { VariantProps } from 'class-variance-authority';
import React from 'react';

import { switchVariants } from './Switch.variants';
import { SwitchLabel } from './SwitchLabel';

export type SwitchContextType = {
  disabled?: boolean;
  id?: string;
};

export type SwitchLabelProps = React.HTMLAttributes<HTMLLabelElement> & {
  htmlFor?: string;
};

export type SwitchProps = {
  label?: string;
  labelPosition?: 'left' | 'right';
} & React.ComponentProps<typeof RadixSwitch.Root> &
  VariantProps<typeof switchVariants>;

export type SwitchWithVariants = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<SwitchProps> &
    React.RefAttributes<React.ComponentRef<typeof RadixSwitch.Root>>
> & {
  variants: typeof switchVariants;
  Label: typeof SwitchLabel;
};
