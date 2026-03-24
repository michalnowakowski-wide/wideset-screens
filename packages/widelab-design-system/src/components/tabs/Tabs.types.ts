import * as RadixTabs from '@radix-ui/react-tabs';
import { VariantProps } from 'class-variance-authority';
import { ComponentProps } from 'react';
import { SvgIconComponentType } from 'src/types/icon.types';

import { tabsVariants } from './Tabs.variants';

export type TabsSize = VariantProps<typeof tabsVariants>['size'];
export type TabsType = VariantProps<typeof tabsVariants>['type'];

export type TabsContextValue = {
  size: TabsSize;
  type: TabsType;
  divider?: boolean;
  disabled?: boolean;
};

export type TabsProps = {
  size?: TabsSize;
  type?: TabsType;
  divider?: boolean;
  disabled?: boolean;
} & Omit<ComponentProps<typeof RadixTabs.Root>, 'size'>;

export type TabsListProps = ComponentProps<typeof RadixTabs.List>;

export type TabsItemProps = ComponentProps<typeof RadixTabs.Trigger> & {
  value: string;
  active?: boolean;
  disabled?: boolean;
};

export type TabsContentProps = ComponentProps<typeof RadixTabs.Content>;

export type TabsLabelProps = React.HTMLAttributes<HTMLSpanElement>;

export type TabsCountProps = {
  children?: React.ReactNode;
  className?: string;
};

export type TabsIconProps = React.SVGProps<SVGSVGElement> & {
  Icon: SvgIconComponentType;
  disabled?: boolean;
};
