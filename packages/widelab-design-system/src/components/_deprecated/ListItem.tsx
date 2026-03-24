import { cva, VariantProps } from 'class-variance-authority';
import { forwardRef, ReactNode } from 'react';
import { cn } from 'src/lib/utils';

type ListItemPrefixProps = {
  children: ReactNode;
};

const ListItemPrefix = ({ children }: ListItemPrefixProps) => {
  return <div className="mr-2 shrink-0">{children}</div>;
};

type ListItemSuffixProps = {
  children: ReactNode;
  disabled?: boolean;
};

const ListItemSuffix = ({ children, disabled }: ListItemSuffixProps) => {
  return (
    <div className={cn('ml-2 flex shrink-0 items-center gap-2', disabled && 'opacity-50')}>
      {children}
    </div>
  );
};

type ListItemContentProps = {
  children: ReactNode;
};

const ListItemContent = ({ children }: ListItemContentProps) => {
  return <div className="mr-auto flex flex-col truncate">{children}</div>;
};

type ListItemLabelProps = {
  children: ReactNode;
};

const ListItemLabel = ({ children }: ListItemLabelProps) => {
  return <div className="typography-label-strong-sm truncate">{children}</div>;
};

type ListItemDescriptionProps = {
  children: ReactNode;
};

const ListItemDescription = ({ children }: ListItemDescriptionProps) => {
  return <div className="text-static-text-subtle typography-label-sm truncate">{children}</div>;
};

type ListItemHelperTextProps = {
  children: string;
};

const ListItemHelperText = ({ children }: ListItemHelperTextProps) => {
  return <div className="text-static-text-subtle typography-label-sm">{children}</div>;
};

export const listItemVariants = cva(
  cn('rounded-control-medium', 'px-2', 'py-1', 'flex cursor-pointer items-center'),
  {
    variants: {
      useCase: {
        default: cn(
          'focus-visible:outline-2',
          'focus-visible:outline-offset-2',
          'focus-visible:outline-black',
        ),
        dropdownItem: '',
        commandItem: cn(
          'aria-disabled:select-none',
          'aria-disabled:bg-dynamic-background-secondary-opacity-empty-default',
          'aria-disabled:text-dynamic-text-secondary-disabled',
          'aria-disabled:cursor-default',
        ),
      },
      preset: {
        default: cn(
          'bg-dynamic-background-secondary-opacity-empty-default',
          'text-dynamic-text-secondary-default',

          'active:bg-dynamic-background-secondary-opacity-empty-pressed',
          'active:text-dynamic-text-secondary-pressed',
        ),
        destructive: cn(
          'bg-dynamic-background-danger-opacity-empty-default',
          'text-dynamic-text-danger-default',

          'active:bg-dynamic-background-danger-opacity-empty-pressed',
          'active:text-dynamic-text-danger-pressed',
        ),
      },
    },
    compoundVariants: [
      {
        useCase: 'default',
        preset: 'default',
        className: cn(
          'hover:bg-dynamic-background-secondary-opacity-empty-hover',
          'hover:text-dynamic-text-secondary-hover',
        ),
      },
      {
        useCase: 'dropdownItem',
        preset: 'default',
        className: cn(
          'focus:bg-dynamic-background-secondary-opacity-empty-hover',
          'focus:text-dynamic-text-secondary-hover',

          'data-disabled:select-none',
          'data-disabled:bg-dynamic-background-secondary-opacity-empty-default',
          'data-disabled:text-dynamic-text-secondary-disabled',
          'data-disabled:cursor-default',
        ),
      },
      {
        useCase: 'commandItem',
        preset: 'default',
        className: cn(
          'aria-selected:bg-dynamic-background-secondary-opacity-empty-hover',
          'aria-selected:text-dynamic-text-secondary-hover',
        ),
      },
      {
        useCase: 'default',
        preset: 'destructive',
        className: cn(
          'hover:bg-dynamic-background-danger-opacity-empty-hover',
          'hover:text-dynamic-text-danger-hover',
        ),
      },
      {
        useCase: 'dropdownItem',
        preset: 'destructive',
        className: cn(
          'focus:bg-dynamic-background-danger-opacity-empty-hover',
          'focus:text-dynamic-text-danger-hover',
        ),
      },
      {
        useCase: 'commandItem',
        preset: 'destructive',
        className: cn(
          'aria-selected:bg-dynamic-background-danger-opacity-empty-hover',
          'aria-selected:text-dynamic-text-danger-hover',
        ),
      },
    ],
    defaultVariants: {
      useCase: 'default',
      preset: 'default',
    },
  },
);

export type ListItemProps = VariantProps<typeof listItemVariants> & {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

const ListItemTmp = forwardRef<HTMLDivElement, ListItemProps>(
  ({ children, className, useCase, preset, ...props }, ref) => {
    return (
      <div className={cn(listItemVariants({ useCase, preset }), className)} ref={ref} {...props}>
        {children}
      </div>
    );
  },
);
ListItemTmp.displayName = 'ListItem';

const ListItem: typeof ListItemTmp & {
  Content: typeof ListItemContent;
  Description: typeof ListItemDescription;
  HelperText: typeof ListItemHelperText;
  Label: typeof ListItemLabel;
  Prefix: typeof ListItemPrefix;
  Suffix: typeof ListItemSuffix;
} = ListItemTmp as any; // eslint-disable-line

ListItem.Content = ListItemContent;
ListItem.Description = ListItemDescription;
ListItem.HelperText = ListItemHelperText;
ListItem.Label = ListItemLabel;
ListItem.Prefix = ListItemPrefix;
ListItem.Suffix = ListItemSuffix;

export { ListItem };
