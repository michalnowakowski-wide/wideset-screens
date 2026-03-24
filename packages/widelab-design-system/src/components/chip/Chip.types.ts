import { type VariantProps } from 'class-variance-authority';
import {
  ComponentType,
  ForwardRefExoticComponent,
  HTMLAttributes,
  PropsWithoutRef,
  RefAttributes,
  SVGProps,
} from 'react';

import { chipVariants } from './Chip.variants';
import { ChipIcon } from './ChipIcon';

export type ChipContextValue = {
  size: VariantProps<typeof chipVariants>['size'];
  variant: VariantProps<typeof chipVariants>['variant'];
  preset: VariantProps<typeof chipVariants>['preset'];
};

export type ChipProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof chipVariants> & {
    disabled?: boolean;
  };

export type ChipWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<ChipProps> & RefAttributes<HTMLDivElement>
> & {
  Icon: typeof ChipIcon;
};

export type ChipIconProps = SVGProps<SVGSVGElement> & {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};
