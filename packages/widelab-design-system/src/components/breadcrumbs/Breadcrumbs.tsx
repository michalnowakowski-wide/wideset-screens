import * as React from 'react';
import { cn } from 'src/lib/utils';

import { separateBreadcrumbsItems } from './Breadcrumbs.logic';
import { BreadcrumbsProps } from './Breadcrumbs.types';
import { BreadcrumbsDivider } from './BreadcrumbsDivider';
import { BreadcrumbsItem } from './BreadcrumbsItem';

const Breadcrumbs = ({ children, className, separator = 'arrow', ...props }: BreadcrumbsProps) => {
  const childrenArray = React.Children.toArray(children);

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn('align-items group flex flex-nowrap gap-4', className)}
      {...props}
    >
      {separateBreadcrumbsItems(childrenArray, separator)}
    </nav>
  );
};

Breadcrumbs.displayName = 'Breadcrumbs';
Breadcrumbs.Item = BreadcrumbsItem;
Breadcrumbs.Divider = BreadcrumbsDivider;

export { Breadcrumbs };
