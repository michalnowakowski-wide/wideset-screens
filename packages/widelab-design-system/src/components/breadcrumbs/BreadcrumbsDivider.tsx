import { cn } from 'src/lib/utils';

import { breadcrumbsDividersByType } from './Breadcrumbs.logic';
import { BreadcrumbsDividerProps } from './Breadcrumbs.types';

const BreadcrumbsDivider = ({ className, type, children, ...props }: BreadcrumbsDividerProps) => {
  if (!type && !children) return null;
  return (
    <div
      className={cn(
        {
          'text-static-subtle': type === 'arrow',
          'text-(--static-stroke-strong)': !type || type === 'slash',
        },
        'typography-caption-strong-md h-forms-sm min-h-forms-sm flex w-5 items-center justify-center first:-mr-4',
        className,
      )}
      {...props}
    >
      {children ?? (type ? breadcrumbsDividersByType[type] : null)}
    </div>
  );
};

BreadcrumbsDivider.displayName = 'Breadcrumbs.Divider';

export { BreadcrumbsDivider };
