import * as RadixAccordion from '@radix-ui/react-accordion';
import { cn } from 'src/lib/utils';

import { AccordionContext } from './Accordion.context';
import { AccordionProps } from './Accordion.types';
import { AccordionCaption } from './AccordionCaption';
import { AccordionContent } from './AccordionContent';
import { AccordionIcon } from './AccordionIcon';
import { AccordionItem } from './AccordionItem';
import { AccordionTitle } from './AccordionTitle';
import { AccordionTrigger } from './AccordionTrigger';

export const Accordion = ({ className, children, contained, ...props }: AccordionProps) => (
  <AccordionContext.Provider value={{ contained }}>
    <RadixAccordion.Root className={cn('w-full', contained && 'space-y-5', className)} {...props}>
      {children}
    </RadixAccordion.Root>
  </AccordionContext.Provider>
);

Accordion.displayName = 'Accordion';
Accordion.Item = AccordionItem;
Accordion.Content = AccordionContent;
Accordion.Trigger = AccordionTrigger;
Accordion.Title = AccordionTitle;
Accordion.Caption = AccordionCaption;
Accordion.Icon = AccordionIcon;
