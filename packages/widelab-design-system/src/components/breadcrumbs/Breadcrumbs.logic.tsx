import React from 'react';
import { IconBreadcrumbSeparator } from 'src/icons';

import { BreadcrumbsProps } from './Breadcrumbs.types';
import { BreadcrumbsDivider } from './BreadcrumbsDivider';

export const breadcrumbsDividersByType = {
  slash: <span>/</span>,
  arrow: <IconBreadcrumbSeparator className="h-7 w-7" />,
};

export const separateBreadcrumbsItems = (
  items: React.ReactNode[],
  separatorType?: BreadcrumbsProps['separator'],
) =>
  items.reduce(
    (allElements: React.ReactNode[], current: React.ReactNode, index: number) => {
      const isLast = index === items.length - 1;

      allElements.push(
        isLast
          ? React.cloneElement(current as React.ReactElement<{ 'aria-disabled'?: boolean }>, {
              'aria-disabled': true,
            })
          : current,
      );

      if (!isLast && separatorType) {
        allElements.push(<BreadcrumbsDivider key={`separator-${index}`} type={separatorType} />);
      }

      return allElements;
    },
    separatorType ? [<BreadcrumbsDivider key={`separator-start`} type="slash" />] : [],
  );
