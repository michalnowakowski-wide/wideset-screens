import { cn } from 'src/lib/utils';

const AccordionCaption = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('typography-caption-md text-static-subtle', className)} {...props}>
    {children}
  </div>
);

AccordionCaption.displayName = 'AccordionCaption';

export { AccordionCaption };
