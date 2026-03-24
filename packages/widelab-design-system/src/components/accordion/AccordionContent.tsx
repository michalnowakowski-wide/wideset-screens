import * as RadixAccordion from '@radix-ui/react-accordion';
import { cn } from 'src/lib/utils';

import { useAccordionContext } from './Accordion.context';
import { AccordionContentProps } from './Accordion.types';

const AccordionContent = ({ className, children, ...props }: AccordionContentProps) => {
  const { contained } = useAccordionContext();

  return (
    <RadixAccordion.Content
      className={cn(
        'text-static-text-subtle typography-body-md pb-9',
        contained && 'group-hover/item:bg-dynamic-fill-secondary-alpha-hover px-9',
        className,
      )}
      {...props}
    >
      {children}
    </RadixAccordion.Content>
  );
};

AccordionContent.displayName = 'AccordionContent';

export { AccordionContent };
