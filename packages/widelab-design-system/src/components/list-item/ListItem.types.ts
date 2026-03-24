import type { VariantProps } from 'class-variance-authority';
import type {
  ForwardRefExoticComponent,
  HTMLAttributes,
  PropsWithoutRef,
  RefAttributes,
} from 'react';

import { listItemVariants } from './ListItem.variants';
import type { ListItemContent } from './ListItemContent';
import type { ListItemDescription } from './ListItemDescription';
import type { ListItemLabel } from './ListItemLabel';
import type { ListItemPrefix } from './ListItemPrefix';
import type { ListItemSuffix } from './ListItemSuffix';

export type ListItemProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof listItemVariants> & {
    'data-state'?: 'checked' | 'unchecked';
    disabled?: boolean;
  };

export type ListItemWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<ListItemProps> & RefAttributes<HTMLDivElement>
> & {
  Content: typeof ListItemContent;
  Description: typeof ListItemDescription;
  Label: typeof ListItemLabel;
  Prefix: typeof ListItemPrefix;
  Suffix: typeof ListItemSuffix;
};

export type ListItemPrefixProps = HTMLAttributes<HTMLDivElement>;

export type ListItemSuffixProps = HTMLAttributes<HTMLDivElement>;

export type ListItemContentProps = HTMLAttributes<HTMLDivElement>;

export type ListItemLabelProps = HTMLAttributes<HTMLDivElement>;

export type ListItemDescriptionProps = HTMLAttributes<HTMLDivElement>;
