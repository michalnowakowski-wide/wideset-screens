import { cn } from 'src/lib/utils';

import { AccordionIconProps } from './Accordion.types';

const AccordionIcon = ({ className, icon: Icon, ...props }: AccordionIconProps) => (
  <Icon className={cn('mr-5 -ml-2 size-10', className)} {...props} />
);

AccordionIcon.displayName = 'AccordionIcon';

export { AccordionIcon };
