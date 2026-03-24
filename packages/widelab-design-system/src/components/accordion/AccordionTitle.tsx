import { cn } from 'src/lib/utils';

const AccordionTitle = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('text-static-base typography-label-strong-sm', className)} {...props}>
    {children}
  </div>
);

AccordionTitle.displayName = 'AccordionTitle';

export { AccordionTitle };
