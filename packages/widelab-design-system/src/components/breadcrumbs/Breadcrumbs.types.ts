export type BreadcrumbsProps = React.HTMLAttributes<HTMLElement> & {
  separator?: 'slash' | 'arrow' | false;
};

export type BreadcrumbsItemProps = React.HTMLAttributes<HTMLElement> & { asChild?: boolean };

export type BreadcrumbsDividerProps = React.HTMLAttributes<HTMLDivElement> & {
  type?: BreadcrumbsProps['separator'];
};
