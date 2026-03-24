import * as RadixAccordion from '@radix-ui/react-accordion';
import { IconArrowDown } from 'src/icons';
import { cn } from 'src/lib/utils';

import { useAccordionContext } from './Accordion.context';
import { AccordionTriggerProps } from './Accordion.types';
import { accordionTriggerVariants } from './Accordion.variants';

const AccordionTrigger = ({ className, children, ...props }: AccordionTriggerProps) => {
  const { contained } = useAccordionContext();

  return (
    <RadixAccordion.Trigger
      className={cn(accordionTriggerVariants({ contained }), className)}
      {...props}
    >
      {children}
      <IconArrowDown className="ml-auto size-9 text-inherit transition-transform group-data-[state=open]/trigger:rotate-180" />
    </RadixAccordion.Trigger>
  );
};

AccordionTrigger.displayName = 'AccordionTrigger';

export { AccordionTrigger };
