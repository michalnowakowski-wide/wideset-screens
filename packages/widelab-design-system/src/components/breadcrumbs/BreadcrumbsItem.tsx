import { Slot } from '@radix-ui/react-slot';
import { cn } from 'src/lib/utils';

import { BreadcrumbsItemProps } from './Breadcrumbs.types';

const BreadcrumbsItem = ({
  children,
  className,
  asChild = false,
  ...props
}: BreadcrumbsItemProps) => {
  const composedItemClassName = cn(
    'outline-dynamic-primary-default typography-caption-md h-forms-sm min-h-forms-sm rounded-control-large bg-dynamic-secondary-alpha-default text-static-subtle flex items-center gap-4 px-5',
    props['aria-disabled'] === true
      ? 'text-static-base wds-disabled'
      : 'focus-visible:wds-focus-visible hover:bg-dynamic-secondary-alpha-hover focus-visible:bg-dynamic-secondary-alpha-default active:bg-dynamic-secondary-alpha-pressed cursor-pointer',
    className,
  );

  const compProps = {
    tabIndex: props['aria-disabled'] === true ? -1 : 0,
    className: composedItemClassName,
    ...props,
  };

  return asChild ? (
    <Slot {...compProps}>{children}</Slot>
  ) : (
    <button type="button" {...compProps}>
      {children}
    </button>
  );
};

BreadcrumbsItem.displayName = 'Breadcrumbs.Item';

export { BreadcrumbsItem };
