import * as ToggleGroup from '@radix-ui/react-toggle-group';
import { VariantProps } from 'class-variance-authority';
import { ComponentProps, ComponentRef, HTMLAttributes, ReactNode, Ref } from 'react';
import { SvgIconComponentType } from 'src/types/icon.types';

import {
  segmentedControlItemVariants,
  segmentedControlVariants,
} from './SegmentedControl.variants';

export type SegmentedControlSize = VariantProps<typeof segmentedControlVariants>['size'];
export type SegmentedControlVariant = VariantProps<typeof segmentedControlVariants>['variant'];

export type SegmentedControlContextValue = {
  size: SegmentedControlSize;
  variant: SegmentedControlVariant;
};

export type SegmentedControlProps = {
  size?: SegmentedControlSize;
  variant?: SegmentedControlVariant;
  ref?: Ref<ComponentRef<typeof ToggleGroup.Root>>;
  children?: ReactNode;
  className?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
};

export type SegmentedControlIconProps = {
  Icon: SvgIconComponentType;
} & HTMLAttributes<HTMLDivElement>;

export type SegmentedControlItemProps = {
  Icon?: SvgIconComponentType;
  ref?: Ref<ComponentRef<typeof ToggleGroup.Item>>;
} & ComponentProps<typeof ToggleGroup.Item> &
  VariantProps<typeof segmentedControlItemVariants>;
